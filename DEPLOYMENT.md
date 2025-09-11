# 🚀 Deployment Guide

This document provides comprehensive instructions for deploying the Analytics Dashboard application.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [CI/CD Pipeline](#cicd-pipeline)
- [Deployment Options](#deployment-options)
- [Monitoring & Maintenance](#monitoring--maintenance)

## ✅ Prerequisites

- Node.js 18+
- Docker & Docker Compose
- GitHub account with repository access
- Vercel account (for production deployment)

## 🔧 Environment Setup

### Required Environment Variables

Create the following files for different environments:

**`.env.local` (Development)**

```bash
NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1
```

**`.env.production` (Production)**

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
```

### GitHub Secrets Setup

Add these secrets to your GitHub repository:

| Secret              | Description             | Required For          |
| ------------------- | ----------------------- | --------------------- |
| `VERCEL_TOKEN`      | Vercel deployment token | Production deployment |
| `VERCEL_ORG_ID`     | Vercel organization ID  | Production deployment |
| `VERCEL_PROJECT_ID` | Vercel project ID       | Production deployment |
| `SLACK_WEBHOOK`     | Slack webhook URL       | Notifications         |

## 🔄 CI/CD Pipeline

The pipeline consists of several automated jobs:

### 1. **Test & Lint** 🧪

- Runs ESLint for code quality
- Executes unit tests
- Uploads test coverage reports

### 2. **Build** 🏗️

- Builds the Next.js application
- Generates optimized production bundle
- Stores build artifacts

### 3. **Security Audit** 🔒

- Scans dependencies for vulnerabilities
- Runs security audit checks
- Reports security issues

### 4. **Docker Build** 🐳

- Builds multi-platform Docker images
- Pushes to GitHub Container Registry
- Uses build cache for optimization

### 5. **Deploy Staging** 🚀

- Deploys to staging environment (develop branch)
- Runs integration tests
- Available at: `staging-analytics-dashboard.vercel.app`

### 6. **Deploy Production** 🚀

- Deploys to production (master/main branch)
- Performs health checks
- Available at: `analytics-dashboard.vercel.app`

### 7. **Performance Testing** 🔍

- Runs Lighthouse audits
- Checks performance metrics
- Generates performance reports

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Automatic Deployment:**

```bash
# The CI/CD pipeline handles this automatically
git push origin master
```

**Manual Deployment:**

```bash
npm install -g vercel
vercel --prod
```

### Option 2: Docker

**Build and Run:**

```bash
# Build the image
docker build -t analytics-dashboard .

# Run the container
docker run -p 3000:3000 analytics-dashboard
```

**Using Docker Compose:**

```bash
# Production
docker-compose --profile production up

# Development
docker-compose --profile dev up
```

### Option 3: Manual Deployment

**Build for production:**

```bash
npm run build
npm start
```

## 📊 Monitoring & Maintenance

### Health Checks

The application includes a health check endpoint:

```
GET /api/health
```

Response:

```json
{
  "status": "healthy",
  "timestamp": "2025-09-11T10:00:00.000Z",
  "uptime": 1234567,
  "environment": "production",
  "version": "1.0.0",
  "checks": {
    "database": "healthy",
    "memory": {
      "used": 45,
      "total": 128,
      "unit": "MB"
    }
  }
}
```

### Performance Monitoring

- **Lighthouse CI**: Automated performance testing
- **Vercel Analytics**: Built-in performance monitoring
- **Docker Health Checks**: Container health monitoring

### Automated Updates

The pipeline includes automated dependency updates:

- Runs weekly on Mondays
- Creates pull requests with updates
- Includes security patches
- Runs tests before proposing changes

## 🔧 Troubleshooting

### Common Issues

**Build Failures:**

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

**Docker Issues:**

```bash
# Remove containers and rebuild
docker-compose down
docker system prune -f
docker-compose up --build
```

**Deployment Failures:**

- Check environment variables
- Verify secrets configuration
- Review build logs in GitHub Actions

### Support

For deployment issues:

1. Check GitHub Actions logs
2. Review Vercel deployment logs
3. Monitor health check endpoint
4. Contact the development team

## 📈 Performance Optimization

### Bundle Analysis

```bash
# Analyze bundle size
npm run build
# Bundle analyzer will be available at the end of build
```

### Caching Strategy

- Static assets: 1 year cache
- API responses: 5 minutes cache
- Build artifacts: Cached in CI/CD

### Monitoring

- Performance budgets in Lighthouse CI
- Core Web Vitals tracking
- Error monitoring with health checks
