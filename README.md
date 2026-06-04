# Briefly Website

Animated Vite/React landing page for Briefly.

## Deploy to Vercel

Deploy the `website` folder as the Vercel project root. Vite builds the site
from `index.html`, `support.html`, `src/`, and `public/`.

The AdMob file must be available at:

```text
https://briefly-dun.vercel.app/app-ads.txt
```

The AdMob source file lives at `public/app-ads.txt`. Expected contents:

```text
google.com, pub-3452539673821547, DIRECT, f08c47fec0942fa0
```

After deployment, use `https://briefly-dun.vercel.app/support` as the App Store Connect support URL and `https://briefly-dun.vercel.app` as the marketing URL, then run AdMob's app-ads.txt check again.
