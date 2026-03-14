// Backend proxy server for Figma + OpenAI APIs
const http = require('http');
const fs = require('fs');
const path = require('path');
const https = require('https');

const PORT = 3000;

const OPENAI_TIMEOUT_MS = 45000; // Increased from 25s to 45s
const FIGMA_TIMEOUT_MS = 30000; // Increased from 12s to 30s
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;
const MAX_FIGMA_BYTES = 10 * 1024 * 1024; // Increased from 2MB to 10MB

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/api/convert') {
    console.log('📡 Conversion request received');
    collectJsonBody(req, (parseError, data) => {
      if (parseError) {
        sendJson(res, 400, { error: `Parse error: ${parseError.message}` });
        return;
      }

      const openaiKey = data.openaiKey;
      const figmaToken = data.figmaToken || '';
      const fileKey = data.fileKey;

      if (!openaiKey) {
        sendJson(res, 400, { error: 'No OpenAI API key provided' });
        return;
      }

      if (!fileKey) {
        sendJson(res, 400, { error: 'No Figma file key provided' });
        return;
      }

      fetchFigmaFile(fileKey, figmaToken, (figmaError, figmaJson) => {
        if (figmaError) {
          console.error('❌ Figma fetch failed:', figmaError.message);
          sendJson(res, figmaError.statusCode || 500, { error: figmaError.message });
          return;
        }

        const minimizedFigma = buildOptimizedFigmaPayload(figmaJson);
        const prompt = buildConversionPrompt(minimizedFigma);

        callOpenAIWithRetry(openaiKey, prompt, 0, (openAiError, result) => {
          if (openAiError) {
            console.error('❌ Final OpenAI error:', openAiError.message);
            sendJson(res, openAiError.statusCode || 500, { error: openAiError.message });
            return;
          }

          sendJson(res, 200, result);
          console.log('✅ Conversion successful');
        });
      });
    });
    return;
  }

  if (req.url === '/health') {
    sendJson(res, 200, { status: 'ok' });
    return;
  }

  const filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      console.error(`❌ 404: ${filePath}`);
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 Not Found</h1>', 'utf-8');
      return;
    }

    let contentType = 'text/html';
    if (ext === '.js') contentType = 'text/javascript';
    if (ext === '.css') contentType = 'text/css';
    if (ext === '.json') contentType = 'application/json';

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content, 'utf-8');
  });
});

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

function collectJsonBody(req, callback) {
  let body = '';

  req.on('data', chunk => {
    body += chunk.toString();
  });

  req.on('end', () => {
    try {
      callback(null, JSON.parse(body || '{}'));
    } catch (error) {
      callback(error);
    }
  });

  req.on('error', error => callback(error));
}

function fetchJson(options, payload, timeoutMs, callback) {
  const request = https.request(options, response => {
    let responseBody = '';

    response.on('data', chunk => {
      responseBody += chunk;
      if (responseBody.length > MAX_FIGMA_BYTES && options.hostname === 'api.figma.com') {
        request.destroy(new Error('Figma response too large. Try a simpler frame or page.'));
      }
    });

    response.on('end', () => {
      let parsedBody = null;

      try {
        parsedBody = responseBody ? JSON.parse(responseBody) : {};
      } catch (error) {
        callback(new Error(`Invalid JSON from ${options.hostname}: ${error.message}`));
        return;
      }

      callback(null, {
        statusCode: response.statusCode,
        body: parsedBody
      });
    });
  });

  request.setTimeout(timeoutMs, () => {
    request.destroy(new Error(`Request timeout after ${timeoutMs}ms`));
  });

  request.on('error', error => {
    callback(error);
  });

  if (payload) {
    request.write(JSON.stringify(payload));
  }

  request.end();
}

function fetchFigmaFile(fileKey, figmaToken, callback) {
  const options = {
    hostname: 'api.figma.com',
    port: 443,
    path: `/v1/files/${encodeURIComponent(fileKey)}`,
    method: 'GET',
    headers: {
      'User-Agent': 'FigmaFlutterConverter/3.0',
      ...(figmaToken ? { 'X-FIGMA-TOKEN': figmaToken } : {})
    }
  };

  console.log('📥 Fetching Figma file from backend...');

  fetchJson(options, null, FIGMA_TIMEOUT_MS, (error, response) => {
    if (error) {
      callback(new Error('Could not reach Figma API quickly enough. Please try again.'));
      return;
    }

    if (response.statusCode === 200) {
      callback(null, response.body);
      return;
    }

    if (response.statusCode === 403) {
      const authError = new Error(
        'This Figma file is private. Make it public or add a valid Figma token in Settings.'
      );
      authError.statusCode = 403;
      callback(authError);
      return;
    }

    if (response.statusCode === 404) {
      const notFoundError = new Error('Figma file not found. Check that the link is correct.');
      notFoundError.statusCode = 404;
      callback(notFoundError);
      return;
    }

    const genericError = new Error(
      response.body?.err || response.body?.message || `Figma API error (${response.statusCode})`
    );
    genericError.statusCode = response.statusCode || 500;
    callback(genericError);
  });
}

function buildOptimizedFigmaPayload(figmaJson) {
  const documentNode = figmaJson?.document || {};
  const firstPage = Array.isArray(documentNode.children) ? documentNode.children[0] : null;

  return {
    name: figmaJson?.name || 'Untitled Figma File',
    lastModified: figmaJson?.lastModified || null,
    page: summarizeNode(firstPage || documentNode, 0),
    styles: figmaJson?.styles ? Object.keys(figmaJson.styles).slice(0, 50) : []
  };
}

function summarizeNode(node, depth) {
  if (!node || depth > 5) {
    return null;
  }

  const children = Array.isArray(node.children) ? node.children.slice(0, 20) : [];

  return {
    id: node.id,
    name: node.name,
    type: node.type,
    characters: typeof node.characters === 'string' ? node.characters.slice(0, 500) : undefined,
    layoutMode: node.layoutMode,
    primaryAxisSizingMode: node.primaryAxisSizingMode,
    counterAxisSizingMode: node.counterAxisSizingMode,
    itemSpacing: node.itemSpacing,
    paddingLeft: node.paddingLeft,
    paddingRight: node.paddingRight,
    paddingTop: node.paddingTop,
    paddingBottom: node.paddingBottom,
    cornerRadius: node.cornerRadius,
    opacity: node.opacity,
    width: node.absoluteBoundingBox?.width,
    height: node.absoluteBoundingBox?.height,
    x: node.absoluteBoundingBox?.x,
    y: node.absoluteBoundingBox?.y,
    fills: sanitizePaints(node.fills),
    strokes: sanitizePaints(node.strokes),
    effects: sanitizeEffects(node.effects),
    style: node.style
      ? {
          fontFamily: node.style.fontFamily,
          fontWeight: node.style.fontWeight,
          fontSize: node.style.fontSize,
          textAlignHorizontal: node.style.textAlignHorizontal,
          textAlignVertical: node.style.textAlignVertical,
          lineHeightPx: node.style.lineHeightPx,
          letterSpacing: node.style.letterSpacing
        }
      : undefined,
    children: children.map(child => summarizeNode(child, depth + 1)).filter(Boolean)
  };
}

function sanitizePaints(paints) {
  if (!Array.isArray(paints)) {
    return undefined;
  }

  return paints.slice(0, 5).map(paint => ({
    type: paint.type,
    visible: paint.visible,
    opacity: paint.opacity,
    color: paint.color
  }));
}

function sanitizeEffects(effects) {
  if (!Array.isArray(effects)) {
    return undefined;
  }

  return effects.slice(0, 5).map(effect => ({
    type: effect.type,
    visible: effect.visible,
    radius: effect.radius,
    color: effect.color,
    offset: effect.offset
  }));
}

function buildConversionPrompt(figmaPayload) {
  return `Convert this optimized Figma JSON into clean Flutter code.

Requirements:
1. Create a StatelessWidget screen.
2. Use Scaffold and standard Flutter widgets.
3. Preserve layout, sizing, spacing, colors, text styles, and shadows as accurately as possible.
4. Return ONLY valid Dart code.
5. Do not include markdown fences or explanations.

Figma JSON:
${JSON.stringify(figmaPayload)}`;
}

/**
 * Call OpenAI API with retry for transient failures only.
 */
function callOpenAIWithRetry(openaiKey, prompt, attemptNumber, callback) {
  if (attemptNumber > 0) {
    console.log(`🔄 OpenAI retry ${attemptNumber} of ${MAX_RETRIES}`);
  }

  const payload = {
    model: attemptNumber === 0 ? 'gpt-4o-mini' : 'gpt-3.5-turbo', // Fallback for rate limits

    messages: [
      {
        role: 'system',
        content: 'Convert Figma JSON to Flutter StatelessWidget. Output ONLY Dart code.' // Shorter
      },
      { role: 'user', content: prompt }
    ],
    temperature: 0.1,
    max_tokens: 2500
  };

  const options = {
    hostname: 'api.openai.com',
    port: 443,
    path: '/v1/chat/completions',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${openaiKey}`,
      'User-Agent': 'FigmaFlutterConverter/3.0'
    }
  };

  console.log('🤖 Calling OpenAI API...');

  fetchJson(options, payload, OPENAI_TIMEOUT_MS, (error, response) => {
    if (error) {
      const isRetryable =
        attemptNumber < MAX_RETRIES &&
        (error.message.includes('timeout') ||
          error.code === 'ECONNRESET' ||
          error.code === 'ETIMEDOUT' ||
          error.code === 'ECONNREFUSED');

      if (isRetryable) {
        setTimeout(() => {
          callOpenAIWithRetry(openaiKey, prompt, attemptNumber + 1, callback);
        }, RETRY_DELAY * (attemptNumber + 1));
        return;
      }

      callback(new Error('OpenAI request failed. Please retry in a moment.'));
      return;
    }

    if (response.statusCode === 200) {
      callback(null, response.body);
      return;
    }

if (response.statusCode === 429) {
  const retryAfter = response.body?.error?.headers?.['retry-after'] || (attemptNumber + 1) * 30;
  callback(new Error(`OpenAI rate limit exceeded. Wait ${retryAfter}s and retry.`));
  return;
}
if ([500, 502, 503, 504].includes(response.statusCode) && attemptNumber < MAX_RETRIES) {
      setTimeout(() => {
        callOpenAIWithRetry(openaiKey, prompt, attemptNumber + 1, callback);
      }, RETRY_DELAY * (attemptNumber + 1));
      return;
    }

    const errorMessage =
      response.body?.error?.message ||
      `OpenAI API error (${response.statusCode || 'unknown status'})`;

    const finalError = new Error(errorMessage);
    finalError.statusCode = response.statusCode || 500;
    callback(finalError);
  });
}

server.listen(PORT, () => {
  console.log('\n' + '='.repeat(50));
  console.log('✅ Server running at http://localhost:3000');
  console.log('🚀 Figma → Flutter Converter Ready');
  console.log('📁 Open: http://localhost:3000');
  console.log('⚡ Model: gpt-4o-mini');
  console.log(`⏱️  OpenAI timeout: ${OPENAI_TIMEOUT_MS}ms`);
  console.log(`⏱️  Figma timeout: ${FIGMA_TIMEOUT_MS}ms`);
  console.log('🛡️ Backend Figma fetch + payload optimization enabled');
  console.log('='.repeat(50) + '\n');
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE') {
    console.error('❌ Port 3000 is already in use');
  } else {
    console.error('❌ Server error:', error);
  }
  process.exit(1);
});
