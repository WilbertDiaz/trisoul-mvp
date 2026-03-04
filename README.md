# TriSoul MVP

This repository contains the TriSoul MVP - a personalized gift recommendation engine built with an interactive landing page and a Node.js/Express backend that connects to an n8n webhook workflow.

## Features
- **Monolithic Architecture**: Frontend static files are served natively by the Express backend for easy deployment.
- **Dynamic Quiz**: 4-question interactive form fluidly guides the user through gift personalization.
- **Decision Engine**: Calculates a 3-letter recommendation code and matches against predefined logic (`data/recommendations.json`).
- **Webhook Integration**: Sends structural form responses strictly formatted as a JSON payload to an n8n webhook.
- **Responsive Design**: Beautiful, elegant UI following the brand's Ivory and Coral Pink aesthetics.

## Project Structure
```plaintext
/trisoul-mvp
├── /public          # Static frontend files
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── /src             # Backend Node.js code
│   ├── /controllers # API Endpoint Handlers
│   ├── /services    # Core business Logic
│   ├── /data        # JSON Database
│   └── server.js    # Express setup
├── package.json
└── .env.example
```

## Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Setup environment**:
   Copy the example environment variables:
   ```bash
   cp .env.example .env
   ```
   *Optional:* Update `N8N_WEBHOOK_URL` in your `.env` file to test the webhook. If left blank, the app will still function seamlessly, logging that the webhook was skipped.

3. **Start the server**:
   ```bash
   npm start
   ```

4. **Visit the app**:  
   Open your browser to `http://localhost:3000`.

## Deploying to Render.com

This project is explicitly architected and configured to deploy easily on Render's free tier. 

1. Push this code to a new GitHub repository.
2. In the Render Dashboard, click **New > Web Service**.
3. Connect your GitHub repository.
4. Render Configuration:
   - **Name**: `trisoul-mvp` (or as preferred)
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. **Environment Variables**:
   Under the "Environment" section in the Render settings, add the following variables:
   - `N8N_WEBHOOK_URL` -> (Paste your n8n Production Webhook URL)
   - *Note: Render automatically assigns dynamic `PORT` variables, and `src/server.js` is already configured to read `process.env.PORT` natively.*

6. Click **Create Web Service**. Within a few minutes, your MVP will be live!

