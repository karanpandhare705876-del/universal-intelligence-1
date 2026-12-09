# Deployment

## Render (prepared configuration)
1. Sign in to Render and choose **New → Blueprint**.
2. Connect the GitHub repository `karanpandhare705876-del/universal-intelligence-1`.
3. Render reads the root `render.yaml` and creates the Node.js web service.
4. Wait for the deploy to finish, then open the generated `onrender.com` URL.
5. Confirm that `/api/health` returns JSON with `"status":"ok"`.

The repository contains deployment configuration, but a live hosted URL is created only after the owner authorizes the Render deployment.

## Important before connecting a paid AI provider
The initial release does not yet include authentication or rate limiting. Keep provider API keys unset on a public deployment until those protections are implemented. Never put provider keys in frontend JavaScript or commit them to Git.
