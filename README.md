# Lockboard

Password-protected on-screen keyboard. Static page, deploys on Vercel.

## Deploy
    npm i
    npx vercel link
    npx vercel env add KB_USER production
    npx vercel env add KB_PASS production
    npx vercel --prod

Use a long random password. There is no rate limiting.
Preview deployments need the same variables added for Preview, otherwise they return 503.

## Use
Open the production URL, sign in, and bookmark it. Double-tap shift for caps lock.
The draft is saved unencrypted in this browser's localStorage; press Clear on shared devices.
