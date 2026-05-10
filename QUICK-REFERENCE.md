# 🚀 Quick Reference - Vercel Deployment

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | POST | User login |
| `/api/users` | GET | Get all users |

## Environment Variables (Required)

```bash
# .env.local file must contain:
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=your-secret-key-here
```

## Key URLs

### Local Development
- **Frontend**: `http://localhost:3000`
- **API Base**: `http://localhost:3000/api`
- **Docs**: Open README.md

### Production (After Deployment)
- **Frontend**: `https://your-project.vercel.app`
- **API Base**: `https://your-project.vercel.app/api`

## File Locations

| Item | Location |
|------|----------|
| Backend Code | `/api/` |
| Frontend Code | `/public/` |
| Dependencies | `package.json` |
| Vercel Config | `vercel.json` |
| Database Config | `api/config/db.js` |
| Auth Routes | `api/routes/authRoutes.js` |
| User Routes | `api/routes/userRoutes.js` |

## Quick Commands

```bash
# Setup
npm install

# Development
npm run dev

# Test Build
npm run build

# Deploy to Vercel
vercel --prod

# Check setup
./pre-deploy-check.sh
```

## Folder Structure at a Glance

```
/
├── api/            ← Backend (in `/api` for serverless)
├── public/         ← Frontend (static files)
├── package.json    ← Dependencies
└── vercel.json     ← Routing config
```

## Before Deployment Checklist

- [ ] `.env.local` created and filled with correct values
- [ ] `npm install` completed
- [ ] `npm run dev` works locally
- [ ] Frontend loads at `http://localhost:3000`
- [ ] API responds at `http://localhost:3000/api`
- [ ] All pages work and connect to database

## Common Issues & Solutions

| Problem | Solution |
|---------|----------|
| "Cannot find module" | Run `npm install` |
| API returns 404 | Check `vercel.json` routing |
| Database won't connect | Verify `DATABASE_URL` in `.env.local` |
| Frontend shows blank | Check browser console, clear cache |
| CORS errors | Verify API URL in frontend code |

## File Changes Made

✅ Created `/api` - Backend serverless functions
✅ Created `/public` - Frontend static files
✅ Created root `package.json` - Combined dependencies
✅ Created `vercel.json` - Routing configuration
✅ Created `.env.example` - Environment template
✅ Copied all backend files to `/api`
✅ Copied all frontend files to `/public`
✅ Created documentation (README, DEPLOYMENT, MIGRATION, STRUCTURE)

## Next Action

👉 **Start here**: Read [MIGRATION.md](MIGRATION.md) for API URL updates needed in frontend

---

**Ready to Deploy? 🚀** Follow [DEPLOYMENT.md](DEPLOYMENT.md)
