#!/bin/bash
# Pre-deployment Checklist for Vercel

echo "🚀 Career Crafter - Pre-Deployment Checklist"
echo "==========================================="
echo ""

# Check Node version
echo "✓ Checking Node.js version..."
node_version=$(node -v)
echo "  Current: $node_version"
echo ""

# Check npm version
echo "✓ Checking npm version..."
npm_version=$(npm -v)
echo "  Current: $npm_version"
echo ""

# Check if .env.local exists
echo "✓ Checking environment variables..."
if [ -f ".env.local" ]; then
    echo "  ✅ .env.local found"
else
    echo "  ⚠️  .env.local not found - Copy from .env.example"
fi
echo ""

# Check if node_modules exists
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  ✅ node_modules found"
else
    echo "  ⚠️  node_modules not found - Run: npm install"
fi
echo ""

# Check folder structure
echo "✓ Checking folder structure..."
if [ -d "api" ] && [ -d "public" ]; then
    echo "  ✅ api/ and public/ folders found"
else
    echo "  ❌ Missing api/ or public/ folder"
fi
echo ""

# Check critical files
echo "✓ Checking critical files..."
files=("package.json" "vercel.json" ".env.example" "api/index.js" "public/index.html")
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ Missing: $file"
    fi
done
echo ""

# Check database connection
echo "✓ Checking database..."
if grep -q "DATABASE_URL" .env.local 2>/dev/null; then
    echo "  ✅ DATABASE_URL configured"
else
    echo "  ⚠️  DATABASE_URL not set in .env.local"
fi
echo ""

echo "==========================================="
echo "✅ Pre-deployment checks complete!"
echo ""
echo "Next steps:"
echo "1. Ensure all environment variables are set in .env.local"
echo "2. Test locally: npm run dev"
echo "3. Deploy: vercel --prod"
echo ""
