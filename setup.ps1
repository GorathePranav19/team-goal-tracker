# TeamPulse Setup Script
# This script helps you set up the TeamPulse development environment

Write-Host "🎯 TeamPulse Setup Script" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Check Node.js version
Write-Host "Checking Node.js version..." -ForegroundColor Yellow
$nodeVersion = node -v
if ($nodeVersion -match "v(\d+)\.") {
    $majorVersion = [int]$Matches[1]
    if ($majorVersion -ge 18) {
        Write-Host "✓ Node.js $nodeVersion (OK)" -ForegroundColor Green
    } else {
        Write-Host "✗ Node.js $nodeVersion (Need 18+)" -ForegroundColor Red
        exit 1
    }
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
$npmVersion = npm -v
Write-Host "✓ npm $npmVersion" -ForegroundColor Green

# Install dependencies
Write-Host "`nInstalling dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Check for .env file
Write-Host "`nChecking environment configuration..." -ForegroundColor Yellow
if (Test-Path ".env") {
    Write-Host "✓ .env file exists" -ForegroundColor Green
} else {
    Write-Host "! .env file not found. Creating from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created. Please edit it with your configuration." -ForegroundColor Green
    Write-Host "  Important: Set DATABASE_URL, NEXTAUTH_SECRET, and ANTHROPIC_API_KEY" -ForegroundColor Yellow
}

# Check PostgreSQL connection
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Ensure PostgreSQL is running and DATABASE_URL is configured in .env" -ForegroundColor White
Write-Host "2. Ensure Redis is running (optional for full functionality)" -ForegroundColor White
Write-Host "3. Run: npm run db:generate" -ForegroundColor White
Write-Host "4. Run: npm run db:push" -ForegroundColor White
Write-Host "5. Run: npm run db:seed (optional - creates demo data)" -ForegroundColor White
Write-Host "6. Run: npm run dev" -ForegroundColor White

Write-Host "`n🚀 Setup complete! Follow the next steps above to finish configuration." -ForegroundColor Green
