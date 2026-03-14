# 🚀 Deployment Guide

Complete step-by-step guide to deploy the Figma → Flutter Converter to production.

## Option 1: Vercel (Recommended - FREE + EASIEST)

### 60-Second Deploy

**Prerequisites:**
- GitHub account (free)
- Vercel account (free)

**Steps:**

1. **Fork the Repository**
   - Go to: https://github.com/yourusername/figma-flutter-converter
   - Click "Fork"

2. **Deploy to Vercel**
   - Go to: https://vercel.com/new
   - Import GitHub repo
   - Click "Import"
   - Vercel auto-detects static site

3. **Add Environment Variables**
   - Project Settings → Environment Variables
   - Add: `OPENAI_API_KEY` = your-key-from-https://platform.openai.com/api-keys
   - Add: `FIGMA_TOKEN` = optional
   - Redeploy

4. **Done!** 🎉
   - Your app is live at: `https://yourproject.vercel.app`
   - Auto-deploys on every GitHub push

#### Vercel Pricing
- Free tier: Perfect for this app
- $0 per month
- Unlimited deployments
- Fast CDN
- Custom domain support

---

## Option 2: Netlify (FREE + EASY)

### 90-Second Deploy

**Prerequisites:**
- GitHub account

**Steps:**

1. **Connect GitHub**
   - Go to: https://netlify.com
   - Click "New site from Git"
   - Connect GitHub repo

2. **Configure Build**
   - Build command: (leave empty)
   - Publish directory: `public`
   - Click Deploy

3. **Add Environment Variables**
   - Site Settings → Build & Deploy → Environment
   - Add: `OPENAI_API_KEY`
   - Trigger redeploy

4. **Done!** 🎉
   - Live at: `https://yoursite.netlify.app`
   - Custom domain available

#### Netlify Pricing
- Free tier: Enough for this app
- $0 per month
- Unlimited bandwidth
- Auto HTTPS
- Git integration

---

## Option 3: GitHub Pages (COMPLETELY FREE)

### Steps

1. **Enable Pages**
   - Repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: main
   - Folder: `public`
   - Save

2. **Add Custom Domain** (optional)
   - Settings → Pages
   - Enter custom domain
   - Add DNS CNAME record

3. **Done!** 🎉
   - Live at: `https://yourusername.github.io/figma-flutter-converter`
   - OR your custom domain

#### GitHub Pages Pricing
- Completely FREE
- No hidden costs
- 1GB storage
- Fast CDN
- SSL included

**Note:** Both public/private repos work the same.

---

## Option 4: Railway (Simple + Modern)

### Steps

1. **Create Railway Account**
   - Go to: https://railway.app
   - Sign up with GitHub

2. **Deploy**
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Choose your repo
   - Auto-detects static site

3. **Configure**
   - Add environment variable: `OPENAI_API_KEY`
   - Railway auto-deploys

4. **Done!** 🎉

#### Railway Pricing
- Free tier: Perfect for static sites
- $5/month credits after free trial
- Very developer-friendly

---

## Option 5: Docker + Cloud Run (SCALABLE)

### For Advanced Users (AWS, GCP, Azure)

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY public /app/public
EXPOSE 3000
CMD ["npm", "start"]
```

### Deploy to Google Cloud Run

```bash
# 1. Create project
gcloud projects create figma-flutter-converter

# 2. Build image
gcloud builds submit --tag gcr.io/figma-flutter-converter/app

# 3. Deploy
gcloud run deploy figma-flutter --image gcr.io/figma-flutter-converter/app --platform managed

# 4. Done! Get URL
```

#### Pricing
- Free tier: 2M requests/month
- Then: $0.0000025 per request
- Very cheap at scale

---

## Option 6: AWS S3 + CloudFront

### For Enterprise Deployments

```bash
# 1. Create S3 bucket
aws s3 mb s3://figma-flutter-converter

# 2. Upload files
aws s3 sync public/ s3://figma-flutter-converter/

# 3. Create CloudFront distribution
# Point to S3 bucket
# Enable caching

# 4. Done!
```

#### Pricing
- S3: $0.023 per GB stored
- CloudFront: $0.085 per GB transferred
- ~$10-50/month depending on traffic

---

## Comparison Table

| Platform | Cost | Speed | Custom Domain | CI/CD | Notes |
|----------|------|-------|---------------|-------|-------|
| **Vercel** | Free | ⚡⚡⚡ Fastest | Yes | Yes | BEST CHOICE |
| **Netlify** | Free | ⚡⚡⚡ Fast | Yes | Yes | Great alternative |
| **GitHub Pages** | Free | ⚡⚡ Okay | Yes | Yes | All-in-one |
| **Railway** | Free | ⚡⚡⚡ Fast | Yes | Yes | Modern |
| **Cloud Run** | ~$10 | ⚡⚡⚡ Fast | Yes | Yes | Scalable |
| **AWS S3** | ~$10 | ⚡⚡⚡ Fast | Yes | Manual | Enterprise |

---

## Production Checklist

Before deploying:

- [ ] Test locally: `python -m http.server 3000 --directory public`
- [ ] Update `README.md` with your details
- [ ] Add OPENAI_API_KEY environment variable
- [ ] Test API key works
- [ ] Test with sample Figma file
- [ ] Check mobile responsiveness
- [ ] Add custom domain (optional)
- [ ] Set up monitoring (optional)
- [ ] Add analytics (optional)

---

## Post-Deployment

### Add Custom Domain (Example: Vercel)

1. **Buy Domain**
   - GoDaddy, Namecheap, Google Domains, etc.
   - Cost: ~$10-15/year

2. **Add to Vercel**
   - Project Settings → Domains
   - Enter domain name
   - Add DNS records as shown

3. **Enable HTTPS**
   - Vercel auto-enables
   - Free SSL certificate

4. **Update Links**
   - Change GitHub URLs
   - Update documentation
   - Update social media

### Monitor & Analytics (Optional)

**Vercel Analytics:**
- Built-in
- Shows traffic, errors, performance
- Free tier included

**Google Analytics:**
- Add to `public/index.html`:
  ```html
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_ID');
  </script>
  ```

---

## Troubleshooting Deployment

### "Build failed on Vercel"
- Check: All files in `/public` folder
- Check: `vercel.json` configuration
- Check: No private files committed

### "404 - index.html not found"
- Ensure file is in `/public/index.html`
- Not in root directory
- Case-sensitive on Linux

### "API key not working"
- Check environment variable name: `OPENAI_API_KEY`
- Ensure value is set correctly
- Redeploy after adding variable
- Check for trailing spaces

### "CORS error from Figma API"
- CORS is allowed for Figma API
- If error persists, add Figma token
- Public files don't need token

---

## Advanced: Custom API Backend

For higher volume, add Node.js backend:

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.static('public'));

app.post('/api/convert', async (req, res) => {
  // Backend conversion logic
  // More secure than client-side API key
});

app.listen(3000);
```

Then deploy with:
```bash
vercel --prod
```

---

## Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **GitHub Pages**: https://pages.github.com
- **OpenAI API**: https://platform.openai.com/docs

---

**Next Steps:**
1. Choose deployment platform
2. Follow steps above
3. Share your app!
4. Report issues on GitHub

🎉 You're ready to deploy!
