# VidConf - Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Recommended) ⭐

Vercel is the official Next.js hosting platform with zero-config deployment.

#### Prerequisites
- Vercel account (free at vercel.com)
- GitHub repository connected

#### Steps

1. **Push to GitHub**
```bash
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add all variables from `.env.local`:
     ```
     NEXT_PUBLIC_FIREBASE_API_KEY
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
     NEXT_PUBLIC_FIREBASE_PROJECT_ID
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
     NEXT_PUBLIC_FIREBASE_APP_ID
     NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
     NEXT_PUBLIC_APP_URL
     NEXT_PUBLIC_APP_NAME
     ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live! 🎉

#### Benefits
✅ Zero-config deployment
✅ Automatic HTTPS
✅ Global CDN
✅ Automatic previews for PRs
✅ Free tier available
✅ Serverless functions support

---

### Option 2: Netlify

#### Prerequisites
- Netlify account (free at netlify.com)
- GitHub repository

#### Steps

1. **Connect Repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select GitHub
   - Choose your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

3. **Add Environment Variables**
   - Go to Site settings → Build & deploy → Environment
   - Add all variables from `.env.local`

4. **Deploy**
   - Click "Deploy site"
   - Your app is live!

---

### Option 3: AWS Amplify

#### Prerequisites
- AWS account
- GitHub repository

#### Steps

1. **Connect to Amplify**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Select GitHub
   - Choose your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Output directory: `.next`

3. **Add Environment Variables**
   - In Amplify console, add all variables from `.env.local`

4. **Deploy**
   - Click "Save and deploy"
   - Your app is live!

---

### Option 4: Railway

#### Prerequisites
- Railway account (free at railway.app)
- GitHub repository

#### Steps

1. **Create New Project**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub"

2. **Select Repository**
   - Choose your GitHub repository
   - Click "Deploy"

3. **Add Environment Variables**
   - In Railway dashboard, go to Variables
   - Add all variables from `.env.local`

4. **Configure**
   - Set start command: `npm start`
   - Set build command: `npm run build`

5. **Deploy**
   - Railway automatically deploys
   - Your app is live!

---

### Option 5: DigitalOcean App Platform

#### Prerequisites
- DigitalOcean account
- GitHub repository

#### Steps

1. **Create App**
   - Go to DigitalOcean App Platform
   - Click "Create App"
   - Select GitHub
   - Choose your repository

2. **Configure**
   - Set build command: `npm run build`
   - Set run command: `npm start`

3. **Add Environment Variables**
   - Add all variables from `.env.local`

4. **Deploy**
   - Click "Create Resources"
   - Your app is live!

---

### Option 6: Render

#### Prerequisites
- Render account (free at render.com)
- GitHub repository

#### Steps

1. **Create Web Service**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect GitHub repository

2. **Configure**
   - Build command: `npm run build`
   - Start command: `npm start`
   - Environment: Node

3. **Add Environment Variables**
   - Add all variables from `.env.local`

4. **Deploy**
   - Click "Create Web Service"
   - Your app is live!

---

## 🔐 Environment Variables for Production

Make sure to set these in your hosting platform:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_APP_NAME=VidConf
```

---

## 📊 Performance Optimization

### Build Optimization
```bash
# Production build with optimization
npm run build

# Analyze bundle size
npm run build -- --analyze
```

### Image Optimization
- Next.js automatically optimizes images
- Use `next/image` component for images

### Code Splitting
- Automatic code splitting by Next.js
- Dynamic imports for large components

---

## 🔒 Security Checklist

Before deploying to production:

- [ ] Environment variables are set correctly
- [ ] Firebase security rules are configured
- [ ] HTTPS is enabled
- [ ] CORS is properly configured
- [ ] API keys are restricted to your domain
- [ ] Database rules are set to production mode
- [ ] No sensitive data in code
- [ ] Error messages don't expose sensitive info

---

## 📈 Monitoring & Analytics

### Firebase Console
- Monitor authentication events
- Check database usage
- View error logs

### Hosting Platform Analytics
- **Vercel**: Deployment analytics, performance metrics
- **Netlify**: Build logs, analytics
- **AWS**: CloudWatch logs
- **Railway**: Logs and metrics
- **DigitalOcean**: App metrics
- **Render**: Logs and metrics

---

## 🚨 Troubleshooting Deployment

### Build Fails
1. Check build logs in hosting platform
2. Verify all dependencies are installed
3. Check for TypeScript errors: `npm run build`
4. Ensure environment variables are set

### App Crashes After Deploy
1. Check application logs
2. Verify environment variables
3. Check Firebase connection
4. Review error messages

### Slow Performance
1. Check bundle size
2. Enable caching
3. Use CDN
4. Optimize images
5. Check database queries

### Firebase Connection Issues
1. Verify API keys are correct
2. Check Firebase security rules
3. Ensure domain is whitelisted
4. Check CORS settings

---

## 🔄 Continuous Deployment

### Automatic Deployments
Most platforms support automatic deployments on push:

1. Push to main branch
2. Platform automatically builds
3. Tests run (if configured)
4. App deploys automatically
5. Live in minutes!

### Preview Deployments
- Vercel: Automatic preview for each PR
- Netlify: Deploy previews for PRs
- GitHub: Deployment status checks

---

## 📝 Custom Domain

### Add Custom Domain

1. **Purchase Domain**
   - GoDaddy, Namecheap, Google Domains, etc.

2. **Configure DNS**
   - Point domain to hosting platform
   - Follow platform-specific instructions

3. **Enable HTTPS**
   - Most platforms auto-enable SSL
   - Certificate is free

4. **Update Environment Variables**
   - Set `NEXT_PUBLIC_APP_URL` to your domain

---

## 💰 Cost Estimation

### Vercel
- **Free tier**: Perfect for getting started
- **Pro**: $20/month for advanced features
- **Enterprise**: Custom pricing

### Netlify
- **Free tier**: Great for small projects
- **Pro**: $19/month
- **Business**: $99/month

### AWS Amplify
- **Free tier**: 1000 build minutes/month
- **Pay as you go**: After free tier

### Railway
- **Free tier**: $5 credit/month
- **Pay as you go**: After free tier

### DigitalOcean
- **Basic**: $5/month
- **Standard**: $12/month+

### Render
- **Free tier**: Limited resources
- **Starter**: $7/month
- **Standard**: $12/month+

---

## 🎯 Recommended Setup

For best results:

1. **Use Vercel** - Best for Next.js
2. **Connect GitHub** - Automatic deployments
3. **Set environment variables** - In platform dashboard
4. **Enable preview deployments** - For testing PRs
5. **Configure custom domain** - For production
6. **Set up monitoring** - Track performance

---

## 📚 Additional Resources

- [Vercel Deployment Guide](https://vercel.com/docs/concepts/deployments/overview)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Netlify Deployment](https://docs.netlify.com/)

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Environment variables configured
- [ ] Build succeeds locally
- [ ] No console errors
- [ ] Firebase rules configured
- [ ] Custom domain set up (optional)
- [ ] HTTPS enabled
- [ ] Monitoring configured
- [ ] Backup plan in place
- [ ] Team has access

---

**Ready to deploy? Choose your platform and get started! 🚀**
