# Career Crafter - Deployment Checklist

## Before Deployment ✅

- [ ] Copy `.env.example` to `.env.local`
- [ ] Fill in all environment variables:
  - [ ] `DATABASE_URL` - PostgreSQL connection string
  - [ ] `JWT_SECRET` - Strong random string for JWT
  - [ ] `CLERK_SECRET_KEY` - If using Clerk auth
- [ ] Run `npm install` to install dependencies
- [ ] Test locally with `npm run dev`
- [ ] Verify API routes are working
- [ ] Check that frontend assets load correctly
- [ ] Test login/signup functionality locally
- [ ] Ensure database schema is created (see `Backend/career_crafter_schema.sql`)

## Vercel Setup ✅

- [ ] Create account at [vercel.com](https://vercel.com)
- [ ] Install Vercel CLI: `npm install -g vercel`
- [ ] Connect your Git repository (GitHub/GitLab/Bitbucket)
- [ ] Configure environment variables in Vercel dashboard
- [ ] Set Node version to 18.x in project settings

## Deployment Steps ✅

### Using Vercel CLI
```bash
vercel --prod
```

### Using GitHub Integration
1. Push code to GitHub
2. Connect repo to Vercel
3. Vercel auto-deploys on push

### Verify Deployment

- [ ] Check that API endpoints are accessible
- [ ] Test `/api/auth/register` endpoint
- [ ] Test `/api/auth/login` endpoint
- [ ] Verify frontend pages load
- [ ] Test login functionality on deployed site
- [ ] Check browser console for errors
- [ ] Verify database connectivity

## Post-Deployment ✅

- [ ] Monitor Vercel logs for errors
- [ ] Test all user flows:
  - [ ] User registration
  - [ ] User login
  - [ ] Assessment page
  - [ ] Dashboard views
  - [ ] Career paths
- [ ] Set up custom domain (optional)
- [ ] Configure SSL/TLS (auto-configured by Vercel)
- [ ] Set up monitoring/logging

## Important Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Project Settings**: https://vercel.com/dashboard/[project-name]/settings
- **Environment Variables**: https://vercel.com/dashboard/[project-name]/settings/environment-variables
- **Deployments**: https://vercel.com/dashboard/[project-name]/deployments
- **Logs**: https://vercel.com/dashboard/[project-name]/logs

## Troubleshooting

### Issue: API routes returning 404
- ✓ Check `vercel.json` routing configuration
- ✓ Ensure `api/index.js` exists
- ✓ Verify environment variables are set

### Issue: Database connection failed
- ✓ Verify `DATABASE_URL` is correct
- ✓ Check database firewall allows Vercel IP
- ✓ Ensure database is running and accessible

### Issue: Frontend assets not loading
- ✓ Verify files are in `/public` folder
- ✓ Check file paths in HTML (use relative paths)
- ✓ Clear browser cache

### Issue: CORS errors
- ✓ Verify CORS is enabled in `api/index.js`
- ✓ Check API URL in frontend code
- ✓ Update frontend to use deployed API URL

## Notes

- Remember to never commit `.env.local` files
- Keep secrets secure - use Vercel's environment variables
- Monitor your Vercel deployment usage
- Database should be externally hosted (not local)

---

**Status**: Ready for deployment 🚀
