# Deployment Guide

This guide provides step-by-step instructions for deploying your portfolio website to various platforms.

## Pre-Deployment Checklist

Before deploying, ensure you have completed the following:

- [ ] Updated `client/src/data/portfolio.ts` with your actual information
- [ ] Customized colors and branding in `client/src/index.css`
- [ ] Tested all sections and animations locally with `pnpm run dev`
- [ ] Verified responsive design on mobile devices
- [ ] Updated social media links in portfolio data
- [ ] Set up custom domain (optional)
- [ ] Reviewed SEO meta tags in `client/index.html`

## Build for Production

Before deploying, build the project for production:

```bash
pnpm run build
```

This creates an optimized `dist/` folder ready for deployment.

## Deployment Platforms

### 1. Vercel (Recommended)

Vercel is the creator of Next.js and provides excellent support for Vite projects.

**Steps:**

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Push to Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/portfolio-website.git
   git push -u origin main
   ```

3. **Import Project to Vercel**
   - Click "New Project" on Vercel dashboard
   - Select your Git repository
   - Vercel auto-detects Vite configuration
   - Click "Deploy"

4. **Configure Custom Domain**
   - Go to project settings
   - Click "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

**Advantages:**
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Free tier available
- Environment variables support

### 2. Netlify

Netlify provides excellent static site hosting with continuous deployment.

**Steps:**

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build Project**
   ```bash
   pnpm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod --dir=dist
   ```

4. **Connect Git Repository (Optional)**
   - Link your GitHub repository for automatic deployments
   - Netlify will rebuild on every push

**Advantages:**
- Easy CLI deployment
- Form handling built-in
- Analytics included
- Split testing available
- Free tier with generous limits

### 3. GitHub Pages

Deploy directly from your GitHub repository.

**Steps:**

1. **Update Vite Config**
   
   Edit `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/portfolio-website/',
     // ... rest of config
   })
   ```

2. **Build Project**
   ```bash
   pnpm run build
   ```

3. **Create gh-pages Branch**
   ```bash
   git checkout --orphan gh-pages
   git rm -rf .
   cp -r dist/* .
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin gh-pages
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Select "gh-pages" branch
   - Save

**Advantages:**
- Free hosting
- Integrated with GitHub
- No build configuration needed
- Custom domain support

### 4. AWS S3 + CloudFront

For advanced users wanting maximum control and scalability.

**Steps:**

1. **Create S3 Bucket**
   - Go to AWS S3 console
   - Create bucket with same name as your domain
   - Enable static website hosting

2. **Upload Files**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name/
   ```

3. **Set Up CloudFront**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure SSL certificate
   - Add custom domain

4. **Configure DNS**
   - Update Route 53 records
   - Point domain to CloudFront distribution

**Advantages:**
- Maximum scalability
- Global CDN
- Advanced caching options
- Pay-as-you-go pricing

### 5. Railway

Simple deployment platform with Git integration.

**Steps:**

1. **Connect GitHub**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Authorize Railway

2. **Configure Build**
   - Railway auto-detects Vite
   - Set build command: `pnpm run build`
   - Set start command: `pnpm run preview`

3. **Deploy**
   - Click "Deploy"
   - Railway builds and deploys automatically

## Environment Variables

For production deployments, set the following environment variables:

```env
VITE_APP_TITLE=Your Portfolio
VITE_APP_LOGO=https://your-logo-url.png
VITE_ANALYTICS_ENDPOINT=https://your-analytics-endpoint
VITE_ANALYTICS_WEBSITE_ID=your-website-id
```

### Setting Environment Variables

**Vercel:**
- Project Settings → Environment Variables

**Netlify:**
- Site Settings → Build & Deploy → Environment

**GitHub Pages:**
- Repository Secrets (for build-time variables)

## Custom Domain Setup

### Using Vercel

1. Go to project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration (usually CNAME record)

### Using Netlify

1. Go to site settings
2. Click "Domain management"
3. Add custom domain
4. Update DNS records

### Using GitHub Pages

1. Add `CNAME` file to repository root with your domain
2. Update DNS records to point to GitHub Pages
3. Enable HTTPS in repository settings

## SSL/HTTPS

All recommended platforms provide free SSL certificates:

- **Vercel**: Automatic
- **Netlify**: Automatic
- **GitHub Pages**: Automatic
- **AWS**: Use AWS Certificate Manager

## Performance Optimization

### Enable Gzip Compression

Most platforms enable this automatically. Verify in:
- Vercel: Automatic
- Netlify: Automatic
- GitHub Pages: Automatic

### Configure Caching Headers

**Vercel:**
```json
{
  "headers": [
    {
      "source": "/assets/:path*",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### Image Optimization

- Use external CDN for images (Unsplash, Cloudinary)
- Avoid storing large images in repository
- Use WebP format when possible

## Monitoring & Analytics

### Add Google Analytics

1. Create Google Analytics account
2. Get tracking ID
3. Add to `client/index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_ID');
   </script>
   ```

### Monitor Performance

- Vercel Analytics: Automatic
- Netlify Analytics: Paid add-on
- Google PageSpeed Insights: Free
- WebPageTest: Free

## Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm run build
      - name: Deploy
        run: |
          # Your deployment command here
```

## Troubleshooting

### Build Fails

**Error:** "Cannot find module"
- Solution: Run `pnpm install` before building

**Error:** "TypeScript errors"
- Solution: Run `pnpm run check` to identify issues

### Deployment Fails

**Error:** "Deployment timeout"
- Solution: Optimize build size, check for large dependencies

**Error:** "404 on refresh"
- Solution: Configure server to serve `index.html` for all routes

### Performance Issues

**Slow loading:**
- Check bundle size: `pnpm run build --analyze`
- Enable gzip compression
- Use CDN for assets

**Animations lag:**
- Reduce particle count
- Disable scanlines effect
- Check browser performance in DevTools

## Post-Deployment

After deployment:

1. **Test all links and forms**
2. **Verify animations work smoothly**
3. **Test on mobile devices**
4. **Check SEO with Google Search Console**
5. **Monitor analytics**
6. **Set up error tracking (Sentry, etc.)**

## Rollback

If deployment has issues:

**Vercel:** Click "Deployments" → Select previous version → Click "Promote to Production"

**Netlify:** Go to "Deploys" → Select previous deploy → Click "Publish deploy"

**GitHub Pages:** Revert commit and push

## Support

For deployment issues:
- Check platform documentation
- Review build logs
- Test locally with `pnpm run preview`
- Check browser console for errors

---

**Happy deploying! 🚀**
