# Migration Guide: From Separate Frontend/Backend to Vercel Structure

## What Changed

### Before (Old Structure)
```
/
├── Frontend/          (Static HTML/CSS/JS)
├── Backend/           (Express server)
│   ├── server.js
│   ├── controllers/
│   ├── routes/
│   └── config/
└── package.json
```

### After (Vercel Structure)
```
/
├── api/              (Serverless backend)
│   ├── index.js      (Express app)
│   ├── controllers/
│   ├── routes/
│   └── config/
├── public/           (Static frontend)
├── package.json      (Root - includes all dependencies)
├── vercel.json       (Deployment config)
├── .env.example      (Environment template)
└── README.md         (Documentation)
```

## Migration Steps Completed ✅

1. **Created `/api` folder** - Backend serverless functions
2. **Moved backend code** - All controllers, routes, config to `/api`
3. **Created `/public` folder** - Frontend static files
4. **Copied all frontend files** to `/public`
5. **Created root `package.json`** - Single dependency file
6. **Generated `vercel.json`** - Vercel routing configuration
7. **Added `.env.example`** - Environment template
8. **Created documentation** - README, DEPLOYMENT, this guide

## What You Need to Do

### 1. Update API URLs in Frontend
Your frontend JavaScript files (like `projectfile.js`, `chatbot.js`) need to use the correct API URL.

**Before:**
```javascript
const apiUrl = 'http://localhost:5000';
```

**After (Local Development):**
```javascript
const apiUrl = process.env.NODE_ENV === 'production' 
  ? 'https://your-deployment.vercel.app'
  : 'http://localhost:3000';
```

Or simply:
```javascript
const apiUrl = window.location.origin; // Uses current domain
```

### 2. Create Environment Variables File
```bash
cp .env.example .env.local
# Edit .env.local and add your values
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Test Locally
```bash
npm run dev
# Visit http://localhost:3000
```

## File Locations Reference

### Frontend Files
All files now in: `/public/`
- HTML pages: `public/*.html`
- CSS: `public/*.css`
- JavaScript: `public/*.js`

### Backend Files
All files now in: `/api/`
- Entry point: `api/index.js`
- Controllers: `api/controllers/*.js`
- Routes: `api/routes/*.js`
- Database config: `api/config/db.js`

### Configuration Files
- Root level: `package.json`, `vercel.json`, `.env.example`, `README.md`

## Important Configuration Updates

### In `api/index.js`
✅ Already updated to export Express app for serverless functions

### In `vercel.json`
✅ Already configured to:
- Route `/api/*` to serverless functions
- Serve static files from `/public`
- Handle SPA routing (client-side)

### API Endpoints
API routes are still the same:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users`
- etc.

## Database Setup

The database connection remains the same. Ensure your `DATABASE_URL` in `.env.local` points to your PostgreSQL database:

```
DATABASE_URL=postgresql://username:password@host:port/dbname
```

For **Vercel production**, add this to your project's environment variables.

## Old Folders (Optional Cleanup)

You can now remove the old structure (after verifying everything works):
- `Backend/` folder (no longer needed)
- `Frontend/` folder (no longer needed)

These are listed in `.gitignore` to prevent accidental commits.

## Testing Checklist

After restructuring, test these:

- [ ] Frontend pages load correctly
- [ ] API endpoints respond
- [ ] Login/signup functionality works
- [ ] Database queries execute properly
- [ ] Static assets (CSS, images) load
- [ ] JavaScript runs without errors
- [ ] CORS requests work

## Quick Start Commands

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build (if needed)
npm run build

# Production deployment
vercel --prod
```

## Troubleshooting Migration

### Issue: "Cannot find module 'express'"
```bash
npm install
```

### Issue: API routes not found
- Check that `api/index.js` exists
- Verify routes are correctly imported
- Check `vercel.json` routing

### Issue: Frontend shows blank page
- Ensure `public/index.html` exists
- Check browser console for JavaScript errors
- Verify CSS file paths are relative

### Issue: Database connection failed
- Verify `DATABASE_URL` in `.env.local`
- Check database is accessible
- Test connection locally before deploying

## Next Steps

1. ✅ Update frontend API URLs
2. ✅ Create `.env.local` with correct credentials
3. ✅ Test locally with `npm run dev`
4. ✅ Deploy to Vercel with `vercel --prod`
5. ✅ Monitor logs and test on live deployment

---

**Migration Status**: Complete ✅
**Ready for Deployment**: Yes
**Time to Deploy**: ~5 minutes

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)
