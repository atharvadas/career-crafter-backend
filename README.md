# Career Crafter - Vercel Deployment Structure

## 📁 Project Structure

```
.
├── api/                           # Backend API (serverless functions)
│   ├── index.js                   # Main Express app entry point
│   ├── config/
│   │   └── db.js                  # Database connection
│   ├── controllers/
│   │   ├── authController.js      # Auth logic
│   │   └── userController.js      # User logic
│   └── routes/
│       ├── authRoutes.js          # Auth endpoints
│       └── userRoutes.js          # User endpoints
│
├── public/                        # Frontend static files
│   ├── index.html                 # Main page
│   ├── login.html                 # Login page
│   ├── signup.html                # Signup page
│   ├── *.css                      # Stylesheets
│   ├── *.js                       # Frontend scripts
│   └── *.html                     # Other pages
│
├── package.json                   # Root dependencies
├── vercel.json                    # Vercel configuration
├── .env.example                   # Environment template
└── README.md                      # This file
```

## 🚀 Deployment Steps

### 1. **Setup Environment Variables**
```bash
# Copy the example file
cp .env.example .env.local

# Fill in your values:
# - DATABASE_URL: PostgreSQL connection string
# - JWT_SECRET: Your secret key for JWT tokens
# - CLERK_SECRET_KEY: If using Clerk authentication
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Test Locally**
```bash
npm run dev
```

### 4. **Deploy to Vercel**

#### Option A: Using Vercel CLI
```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy
vercel

# For production
vercel --prod
```

#### Option B: Using GitHub
1. Push your repository to GitHub
2. Connect your GitHub repo to Vercel
3. Vercel will auto-deploy on every push

#### Option C: Direct Vercel Dashboard
1. Visit [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Add environment variables in project settings
5. Deploy

### 5. **Configure Environment Variables on Vercel**
- Go to your project settings
- Navigate to "Environment Variables"
- Add:
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `CLERK_SECRET_KEY` (if applicable)

## 🔗 API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/users` | Fetch users list |

## 📦 Key Dependencies

- **Express.js**: Web framework
- **PostgreSQL (pg)**: Database
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin support
- **dotenv**: Environment variables
- **@clerk/clerk-sdk-node**: Optional Clerk authentication

## 🔒 Security Notes

1. **Never commit `.env.local`** - Use `.env.example` as template
2. **Keep secrets secure** - Use Vercel's environment variables feature
3. **JWT_SECRET** - Generate a strong random string
4. **Database connection** - Use connection pooling for serverless

## 📝 Important Configuration

### vercel.json
- Routes all `/api/*` requests to serverless functions
- Serves frontend files from `/public` folder
- Falls back to index.html for SPA routing

### package.json
- `start`: Run production server
- `dev`: Run development with nodemon
- Node version: 18.x

## 🛠️ Development Tips

### Local Development
```bash
npm run dev
```
- API available at `http://localhost:3000/api`
- Frontend served from `http://localhost:3000`

### Database Setup
Ensure your PostgreSQL instance is running and DATABASE_URL is properly configured.

### Build for Production
```bash
npm run build
```

## 📱 Frontend Assets
- CSS files: `*.css` in `/public`
- JavaScript: `*.js` in `/public`
- HTML pages: `*.html` in `/public`

## 🐛 Troubleshooting

### API routes not working
- Check that DATABASE_URL is set correctly
- Verify environment variables on Vercel dashboard
- Check Vercel logs for errors

### Frontend not loading
- Ensure all HTML/CSS/JS files are in `/public` folder
- Check that `vercel.json` routing is correct
- Verify static file paths in HTML files

### Database connection errors
- Confirm DATABASE_URL format: `postgresql://user:pass@host:port/dbname`
- Check that database is accessible from Vercel's servers
- Ensure proper firewall rules are set

## 📚 Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Express.js Guide](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 🤝 Support

For issues or questions, check Vercel's documentation or consult your team.

---

**Last Updated**: 2024
**Ready for Production**: ✅
