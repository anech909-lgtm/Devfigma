# 🚀 Quick Start Guide

Get the Figma → Flutter Converter running in minutes. Choose your preferred method.

## ⚡ Fastest: Use Online (No Setup)

1. Go to deployed app: https://figma-flutter-converter.vercel.app (replace with your URL)
2. Get OpenAI API key: https://platform.openai.com/api-keys (free)
3. Paste your Figma design link
4. Click CONVERT
5. Download Flutter project ZIP

**Time to first conversion:** 2 minutes ✅

---

## 💻 Option 1: Run Locally on Windows (Recommended: Node Server)

### Prerequisites
- **Node.js** (v18+)
  - Download: https://nodejs.org
  - Check: `node --version` & `npm --version`

### Steps

1. **Navigate to project**
   ```powershell
   cd figma-flutter-converter
   ```

2. **Install deps & start server**
   ```powershell
   npm install
   npm run dev
   ```

3. **Open Browser**
   ```
   http://localhost:3000
   ```

**Note:** Use `npm run dev` (Node server) for API proxy. Python server only for static files (no conversion).

3. **Open Browser**
   ```
   http://localhost:3000
   ```

4. **Get API Key**
   - Visit: https://platform.openai.com/api-keys
   - Create API key (free $5 credits)
   - Copy key

5. **Configure in App**
   - Click "⚙️ API Configuration"
   - Paste OpenAI API key
   - (Optional) Add Figma token

6. **Convert Design**
   - Paste Figma link: `https://www.figma.com/file/ABC123...`
   - Click "CONVERT NOW"
   - Wait ~5 seconds
   - Download ZIP

**Time to first conversion:** 10 minutes ✅

---

## 📦 Option 2: Run Locally on Mac/Linux

### Prerequisites

```bash
# macOS (using Homebrew)
brew install python3

# Ubuntu/Debian
sudo apt-get install python3.9

# Check installation
python3 --version
```

### Steps

```bash
# 1. Clone project
git clone https://github.com/yourusername/figma-flutter-converter
cd figma-flutter-converter

# 2. Start server
python3 -m http.server 3000 --directory public

# 3. Open browser
# http://localhost:3000

# 4. Follow steps from Windows guide above
```

**Time to first conversion:** 10 minutes ✅

---

## 🌐 Option 3: Deploy to Free Hosting (90 seconds)

### Deploy to Vercel (Recommended)

**No credit card required.**

1. **Create GitHub Account**
   - Go to: https://github.com/signup
   - Sign up (free)

2. **Fork Project**
   - Go to: https://github.com/yourusername/figma-flutter-converter
   - Click "Fork"

3. **Deploy to Vercel**
   - Go to: https://vercel.com/new
   - Click "Import GitHub Repository"
   - Select your fork
   - Click "Import"
   - Vercel auto-configures

4. **Add API Key**
   - Vercel shows: "Environment Variables"
   - Add: `OPENAI_API_KEY` = your-key
   - Click "Deploy"
   - Wait 60 seconds

5. **Access Your App**
   - Vercel shows URL: `https://figma-flutter-xxxx.vercel.app`
   - Your app is live! 🎉

**Time to live app:** 5 minutes ✅

---

## 🎯 Test with Sample Figma File

### Use Public Sample Design

We've prepared sample files for quick testing:

1. **Simple Dashboard**
   - URL: https://www.figma.com/file/sample-dashboard-123
   - Tests: Layout, typography, colors, shadows

2. **Mobile App**
   - URL: https://www.figma.com/file/sample-mobile-456
   - Tests: Responsive, Material 3, animations

3. **Complex Form**
   - URL: https://www.figma.com/file/sample-form-789
   - Tests: Input validation, constraints, spacing

---

## 🔧 Configuration

### Set API Keys

#### Method 1: In-App Settings

1. Run app (any method above)
2. Click "⚙️ API Configuration"
3. Paste keys
4. Keys saved locally (browser storage)

#### Method 2: Environment Variables

Create `.env` file in project root:

```bash
OPENAI_API_KEY=sk-your-key-here
FIGMA_TOKEN=figd_optional-token-here
```

Then run: `python -m http.server 3000 --directory public`

### Get API Keys

#### OpenAI Key (Required)

1. Go to: https://platform.openai.com/api-keys
2. Sign up or log in
3. Create API key
4. Free tier: $5 credits
5. Copy key and paste in app

#### Figma Token (Optional)

1. Go to: https://www.figma.com/developers/api
2. Create personal access token
3. Only needed for private files
4. Public files don't need token

---

## 🐛 Troubleshooting

### "Address already in use" Error

```powershell
# Port 3000 is busy. Use different port:
python -m http.server 8000 --directory public

# Then visit: http://localhost:8000
```

### "Python not found"

```powershell
# Make sure Python is installed
python --version

# If not, download from: https://www.python.org/downloads/
# Choose "Add Python to PATH" during installation
# Restart PowerShell after install
```

### "Invalid Figma URL"

- Make sure file is public (or use Figma token)
- URL format: `https://www.figma.com/file/ABC123...`
- Not a prototype or team file

### "OpenAI API Error"

- Check key is valid: https://platform.openai.com/api-keys
- Check account has credits
- Check no trailing spaces in key
- Try again in 30 seconds (rate limit)

---

## ✅ Verification Checklist

After running locally:

- [ ] App loads at `http://localhost:3000`
- [ ] UI displays correctly (gradient, buttons, text)
- [ ] Can paste Figma URL
- [ ] API key field visible
- [ ] "CONVERT NOW" button clickable
- [ ] Error messages display properly

---

## 📚 Next Steps

1. **Read Documentation**
   - [README.md](./README.md) - Full features
   - [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy to production
   - [MAPPING.md](./MAPPING.md) - Figma-Flutter conversion reference

2. **Test Conversions**
   - Start with simple designs
   - Graduate to complex layouts
   - Try your own Figma files

3. **Deploy Live**
   - Choose hosting (Vercel, Netlify, GitHub Pages)
   - Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Share with team

4. **Customize**
   - Modify UI in `public/index.html`
   - Update Master Prompt in `public/app.js`
   - Add custom features

---

## 🎓 Learning Resources

### Figma API
- Docs: https://www.figma.com/developers/api
- Playground: https://www.figma.com/developers/api#api-intro
- Guides: https://www.figma.com/developers/

### OpenAI API
- Docs: https://platform.openai.com/docs
- API Reference: https://platform.openai.com/docs/api-reference
- Examples: https://platform.openai.com/examples

### Flutter
- Install: https://flutter.dev/docs/get-started/install
- Docs: https://flutter.dev/docs
- Cookbook: https://flutter.dev/docs/cookbook

### JavaScript/Web
- MDN Web Docs: https://developer.mozilla.org
- JavaScript Guide: https://javascript.info
- Async/Await: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous

---

## 💬 Getting Help

### Common Issues

- [Troubleshooting Section](#-troubleshooting) (above)
- GitHub Issues: https://github.com/yourusername/figma-flutter-converter/issues
- GitHub Discussions: https://github.com/yourusername/figma-flutter-converter/discussions

### Community

- Discord: https://discord.gg/figmaflutter (coming soon)
- Twitter: @FigmaFlutterApp
- email: support@figma-flutter.dev

---

## 🎉 You're Ready!

Choose any option above and convert your first Figma design in minutes.

**Questions?** Open an issue on GitHub or join community discussions.

**Happy converting!** 🚀

---

**Next: [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy to production**
