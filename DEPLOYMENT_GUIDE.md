# Deployment Guide: Vercel + Render

This guide explains how to deploy the **Client** on **Vercel** and the **Server** on **Render**.

---

## Phase 1: Prepare for Deployment

### Step 1: Create Production Environment Files

#### For Server (Render):
1. Copy `server/.env.production.example` → `server/.env.production`
2. Update with production values:
   ```env
   MONGODB_URI=your_production_mongodb_uri
   CLIENT_URLs=https://your-client.vercel.app
   GOOGLE_CLIENT_ID=your_google_client_id
   GEMINI_API_KEY=your_gemini_api_key
   JWT_SECRET=your_secure_jwt_secret
   JWT_EXPIRES_IN=7d
   ```
3. **DO NOT commit** `.env.production` to git

#### For Client (Vercel):
1. Copy `client/.env.production.example` → `client/.env.production`
2. Update with production values:
   ```env
   VITE_API_URL=https://your-server-xyz.onrender.com/api
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   ```
3. **DO NOT commit** `.env.production` to git

### Step 2: Update Google OAuth Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** → **OAuth 2.0 Client IDs**
3. Add authorized redirect URIs:
   - `https://your-client.vercel.app` (your Vercel URL)
   - `https://your-client.vercel.app/callback` (if you have a callback route)

---

## Phase 2: Deploy Server on Render (Web Service)

### Prerequisites:
- Render account at [render.com](https://render.com)
- GitHub repository connected to Render

### Steps:

1. **Go to Render Dashboard** → Create new **Web Service**

2. **Connect Repository:**
   - Select your GitHub repository
   - Select branch (e.g., `main`)

3. **Configure Build Settings:**
   - **Name**: `code-translator-server` (or any name)
   - **Root Directory**: `server` ← **CRITICAL**
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid for production)

4. **Add Environment Variables:**
   Click "Advanced" → "Add Environment Variable" for each:
   - `MONGODB_URI` = your MongoDB connection string
   - `CLIENT_URLs` = your Vercel URL (e.g., `https://your-client.vercel.app`)
   - `GOOGLE_CLIENT_ID` = your Google OAuth Client ID
   - `GEMINI_API_KEY` = your Gemini API key
   - `JWT_SECRET` = your secure JWT secret
   - `JWT_EXPIRES_IN` = `7d`

5. **Deploy:**
   - Click "Create Web Service"
   - Render will auto-deploy from GitHub
   - Wait for build to complete (~2-3 minutes)

6. **Get Your Server URL:**
   - Copy the URL from Render dashboard (e.g., `https://code-translator-server.onrender.com`)
   - You'll need this for the client deployment

### Verify Server Deployment:
```bash
# Should return a JSON response or 404 (not a server error)
curl https://your-server.onrender.com/api/health
```

---

## Phase 3: Deploy Client on Vercel (Static Site)

### Prerequisites:
- Vercel account at [vercel.com](https://vercel.com)
- GitHub repository connected to Vercel

### Steps:

1. **Go to Vercel Dashboard** → "New Project"

2. **Import Project:**
   - Select your GitHub repository
   - Framework: Auto-detected as "Vite"

3. **Configure Project Settings:**
   - **Root Directory**: `client` ← **CRITICAL**
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables:**
   - `VITE_API_URL` = your Render server URL (e.g., `https://your-server.onrender.com/api`)
   - `VITE_GOOGLE_CLIENT_ID` = your Google OAuth Client ID

5. **Deploy:**
   - Click "Deploy"
   - Vercel will auto-build and deploy (~1-2 minutes)
   - Get your Vercel URL (e.g., `https://code-translator.vercel.app`)

### Verify Client Deployment:
- Visit `https://your-client.vercel.app`
- Page should load without 404 errors
- Check browser DevTools → Network tab → verify API calls go to Render URL

---

## Phase 4: Final Configuration

After both are deployed:

1. **Update Render Environment Variables:**
   - Go to Render dashboard for your server
   - Update `CLIENT_URLs` to your actual Vercel URL
   - Redeploy server

2. **Test Full Flow:**
   - Visit `https://your-client.vercel.app`
   - Try to register a new account
   - Try to login with email/password
   - Try to login with Google OAuth
   - Try code translation feature
   - Check browser console for errors

---

## Troubleshooting

### Client won't load (404):
- Verify **Root Directory** is set to `client` in Vercel
- Check Vercel build logs for errors

### API calls fail (network error):
- Verify `VITE_API_URL` in Vercel environment variables
- Check Render server is running (visit Render URL)
- Check CORS in server `.env` (CLIENT_URLs should include your Vercel URL)

### Google OAuth fails:
- Verify Google Client ID is correct
- Check Google Cloud Console has your Vercel URL in authorized URIs
- Check browser console for specific error messages

### Server takes long to respond:
- This is normal on Render free tier (30+ sec on first request)
- Upgrade to paid plan to reduce cold starts

### MongoDB connection fails:
- Verify `MONGODB_URI` is correct in Render environment
- Check MongoDB Atlas IP whitelist includes Render IPs or `0.0.0.0/0`

---

## Environment Variable Quick Reference

| Variable | Server/Client | Example |
|----------|---|---|
| `MONGODB_URI` | Server | `mongodb+srv://user:pass@cluster.mongodb.net/` |
| `PORT` | Server | `5000` |
| `CLIENT_URLs` | Server | `https://your-client.vercel.app` |
| `GOOGLE_CLIENT_ID` | Server | OAuth Client ID from Google Cloud |
| `GEMINI_API_KEY` | Server | Gemini API key from Google Cloud |
| `JWT_SECRET` | Server | Random secure string |
| `JWT_EXPIRES_IN` | Server | `7d` |
| `VITE_API_URL` | Client | `https://your-server.onrender.com/api` |
| `VITE_GOOGLE_CLIENT_ID` | Client | OAuth Client ID from Google Cloud |

---

## Auto-Deployment (Continuous Deployment)

Both Vercel and Render support auto-deployment:
- **Every push to `main` branch** automatically triggers a new deployment
- No manual deployment needed after first setup
- Check deployment status in Vercel/Render dashboards

To disable auto-deploy:
- Render: Settings → Disable auto-deploy
- Vercel: Settings → Git → Auto-deploy on push: Off

---

## Local Development (Still Works!)

After deployment, local development is unchanged:
```bash
# Terminal 1: Server
cd server
npm install
npm run dev

# Terminal 2: Client
cd client
npm install
npm run dev
```

Local `.env` files work alongside production deployments.

---

## Next Steps

1. ✅ Create `.env.production` files in `server/` and `client/` (don't commit to git)
2. ✅ Ensure `.env` and `.env.production` are in `.gitignore` (already configured)
3. Deploy server on Render (see Phase 2)
4. Deploy client on Vercel (see Phase 3)
5. Test full application flow
6. Monitor Vercel & Render dashboards for issues
