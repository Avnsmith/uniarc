# 🚀 Deployment Guide - GitHub & Vercel

## 📋 Pre-Deployment Checklist

- [x] Code compiled and tested
- [x] Contracts tested successfully
- [x] Frontend builds without errors
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel project connected
- [ ] Environment variables configured

## 🔧 Step 1: GitHub Repository Setup

### Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Repository name: `uniarc` (or `uniarc-bridge`)
3. Description: `Universal bridge into ARC - One portal. Many chains. Move USDC like it should be.`
4. Visibility: Public or Private (your choice)
5. **Do NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Push Code to GitHub

```bash
cd /Users/vinh/uniarc

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: UniARC bridge with Circle Paymaster integration"

# Add your GitHub remote (replace YOUR_USERNAME with Avnsmith)
git remote add origin https://github.com/Avnsmith/uniarc.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🌐 Step 2: Vercel Deployment

### Option A: Connect via GitHub (Recommended)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your `uniarc` repository from GitHub
4. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build`
   - **Install Command**: `npm install --legacy-peer-deps`
   - **Output Directory**: `.next` (default)

### Option B: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
cd /Users/vinh/uniarc
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? avins
# - Link to existing project? No
# - Project name: uniarc (or uniarc-bridge)
# - Directory: ./
# - Override settings? No
```

## 🔐 Step 3: Environment Variables

Add these environment variables in Vercel Dashboard:

### Required Variables

```env
NEXT_PUBLIC_ARC_RPC_URL=https://rpc-testnet.arc.network
NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=<your_deployed_contract_address>
```

### Optional Variables

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=<your_walletconnect_project_id>
NEXT_PUBLIC_CIRCLE_PAYMASTER_V08=<paymaster_address>
NEXT_PUBLIC_CIRCLE_PAYMASTER_ENTRYPOINT_V08=<entrypoint_address>
```

### How to Add in Vercel:

1. Go to your project in Vercel Dashboard
2. Click "Settings" → "Environment Variables"
3. Add each variable (use "Production", "Preview", and "Development" as needed)
4. Redeploy after adding variables

## 📝 Step 4: Post-Deployment

### Update README

Update the README with:
- Live demo link: `https://your-project.vercel.app`
- Deployment status badge
- Contributing guidelines

### GitHub Actions (Optional)

Create `.github/workflows/test.yml` for CI/CD:

```yaml
name: Test and Build

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install --legacy-peer-deps
      - run: npm run compile
      - run: npm run build
```

## 🔍 Verification

After deployment:

1. ✅ Check Vercel deployment: Visit your project URL
2. ✅ Verify wallet connection works
3. ✅ Test on target network (Arc Testnet)
4. ✅ Check console for errors

## 🐛 Troubleshooting

### Build Fails

- Check environment variables are set
- Verify `npm install --legacy-peer-deps` works
- Check build logs in Vercel dashboard

### Wallet Connection Issues

- Verify `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` is set (if using WalletConnect)
- Check RPC URLs are accessible
- Verify network configurations

### Contract Address Issues

- Make sure contract addresses match deployed contracts
- Verify addresses are valid for the network
- Check contract ABIs are correct

## 📚 Resources

- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Next.js Deployment](https://nextjs.org/docs/deployment)


