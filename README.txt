# Fudik AI — Image Studio integration

## Files
Replace the corresponding project files with:
- `index.html`
- `style.css`
- `script.js`
- Add `image-studio.js` beside them.

## How it works
- The website stays static; it uses a Firebase Cloud Function as a search proxy when deployed to Firebase Hosting. This is a search API, not an inference model.
- When the built-in knowledge base has no answer, the function searches Wikipedia and Lemmy. How/why questions also search Hacker News, and technical questions also search Stack Exchange.
- If Firebase is not configured or the proxy is unavailable, the browser falls back to direct source requests and adds direct search links when discussion results are missing.
- Only the current question is sent to Firebase and the relevant public search APIs. Chat history is not sent. A source can be unavailable or rate-limit requests.
- The browser downloads the web-txt2img runtime and model files from public CDNs/model hosting on first use.
- SD-Turbo and Janus-Pro-1B run locally through WebGPU after download.
- Model files are cached by the browser/library. Browser storage can be cleared by the user or browser.
- The manager can load, unload and purge the library's model cache.

## Requirements / caveats
- Use a current Chrome or Edge over HTTPS (GitHub Pages is HTTPS).
- WebGPU must be available and hardware acceleration enabled.
- Exact VRAM usage and GPU utilization percentages are not exposed reliably to ordinary webpages. The UI deliberately does not invent them.
- SD-Turbo is the suggested first model to test. Janus-Pro-1B is more demanding and may fail on some devices.
- The module imports `web-txt2img` and its tokenizer/runtime dependencies from esm.sh. First load requires internet access.
- The integration is experimental: browser, GPU driver, CDN packaging and model compatibility can affect whether loading succeeds. Test on the target RTX 3060 machine before publishing.

## Firebase search proxy
firebase.json routes /api/search to the search Cloud Function. The proxy is used when the site is served from Firebase Hosting. Other static hosts continue to use the browser fallback.

Do not open index.html by double-clicking it when testing online search. A file:// page has no Firebase /api/search route, and browsers may block its direct cross-origin source requests. Deploy to Firebase Hosting to use the proxy.

After selecting your Firebase project, deploy the site and function with firebase deploy --only functions,hosting. Cloud Functions deployment requires the Blaze pay-as-you-go plan.

## Important
The site does not send prompts or generated images to an inference model. When the chat searches, it sends the current question through the Firebase search function to the relevant public APIs; it does not send the conversation history. Firebase Functions deployment requires a Firebase project on the Blaze pay-as-you-go plan. Initial runtime/model downloads also come from external hosting, so first use is not fully offline.
