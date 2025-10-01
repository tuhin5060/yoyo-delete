# Deployment Guide for Futuristic BD Website

This website is optimized for deployment on multiple platforms using their **free tiers**. Choose your preferred platform below:

## 🚀 Quick Deploy Options

### 1. Vercel (Recommended)
**Free Tier**: 100GB bandwidth, unlimited personal projects

1. **GitHub Integration** (Easiest):
   - Push code to your GitHub repository
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel auto-detects Next.js and deploys

2. **CLI Deployment**:
   ```bash
   npm install -g vercel
   vercel --prod
   ```

### 2. Netlify
**Free Tier**: 100GB bandwidth, 300 build minutes/month

1. **Drag & Drop** (Simplest):
   - Run: `npm run build`
   - Drag the `out` folder to [netlify.com/drop](https://app.netlify.com/drop)

2. **GitHub Integration**:
   - Connect GitHub repo at [netlify.com](https://netlify.com)
   - Build settings are auto-configured via `netlify.toml`

3. **CLI Deployment**:
   ```bash
   npm install -g netlify-cli
   npm run build
   netlify deploy --prod --dir=out
   ```

### 3. Cloudflare Pages
**Free Tier**: Unlimited bandwidth, 500 builds/month

1. **GitHub Integration**:
   - Visit [pages.cloudflare.com](https://pages.cloudflare.com)
   - Connect your GitHub repository
   - Build settings are configured via `wrangler.toml`

2. **Direct Upload**:
   ```bash
   npm run build
   # Upload the 'out' folder via Cloudflare dashboard
   ```

## 📁 Build Commands

The website supports multiple build modes:

- **Development**: `npm run dev`
- **Production Build**: `npm run build`
- **Static Export**: `npm run build:static`
- **Local Preview**: `npm run serve`

## 🔧 Platform-Specific Files

- `vercel.json` - Vercel configuration
- `netlify.toml` - Netlify configuration  
- `wrangler.toml` - Cloudflare Pages configuration
- `next.config.ts` - Optimized for all platforms

## ⚙️ Environment Variables

No environment variables are required for basic deployment. The website works out-of-the-box.

Optional variables for customization:
```bash
SITE_URL=https://your-domain.com
NEXT_TELEMETRY_DISABLED=1
```

## 🚨 Troubleshooting

### Build Issues:
```bash
# Clear dependencies and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for TypeScript errors
npm run type-check

# Test local build
npm run build && npm run serve
```

### Platform-Specific Issues:

**Vercel**:
- Ensure `next.config.ts` is properly configured
- Check build logs in Vercel dashboard

**Netlify**:
- Verify `netlify.toml` settings
- Check that `out` directory is published

**Cloudflare Pages**:
- Ensure `wrangler.toml` configuration
- Verify Node.js version compatibility

## 📊 Performance Features

✅ **Optimized for Free Tiers**:
- Static site generation
- Optimized images and fonts
- Minimal JavaScript bundles
- SEO optimization
- Mobile responsive design

✅ **No Premium Dependencies**:
- No analytics tracking
- No external APIs
- No database requirements
- No serverless functions

## 🌐 Post-Deployment

After deployment:
1. Update `SITE_URL` in your platform's environment variables
2. Test all navigation links
3. Verify mobile responsiveness
4. Check loading speed with PageSpeed Insights

## 📞 Support

For deployment issues:
- Check the platform's documentation
- Review build logs for error details
- Ensure all dependencies are installed

**Built for Futuristic BD - Ready to transform Bangladesh's future! 🇧🇩**