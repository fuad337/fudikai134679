# Fudik AI — Image Studio integration

## Files
Replace the corresponding project files with:
- `index.html`
- `style.css`
- `script.js`
- Add `image-studio.js` beside them.

## How it works
- The website stays static; it uses a Firebase Cloud Function as a search proxy when deployed to Firebase Hosting. This is a search API, not an inference model.
- When the built-in knowledge base has no answer, the Firebase function detects the prompt language, translates the prompt to English, searches Wikipedia and Lemmy, and also searches Hacker News for how/why or technical questions and Stack Exchange for technical questions. It translates the selected result titles and excerpts back to the detected prompt language.
- Search and translation require the Firebase function. If Firebase is unavailable, the site reports that translation/search could not run instead of silently searching in the original language.
- The current question is sent to the Firebase function and Google Cloud Translation. The English query goes to the search sources, and selected result titles/excerpts go to Cloud Translation for the return translation. Chat history is not sent. A source can be unavailable or rate-limit requests.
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

## Firebase search and translation
firebase.json routes /api/search to the search Cloud Function. Serve the site through Firebase Hosting so `/api/search` reaches the function. Opening `index.html` as a local file or hosting it on GitHub Pages does not provide this route.

Enable the Cloud Translation API in the same Google Cloud project as Firebase. The function uses its Google Cloud runtime credentials; no API key is stored in the website. Cloud Translation requires billing. Configure a usage quota and budget in Google Cloud before public use because requests beyond applicable credits can be billed.

After selecting your Firebase project, deploy the site and function with firebase deploy --only functions,hosting. Cloud Functions deployment requires the Blaze pay-as-you-go plan.

## Important
The site does not send prompts or generated images to an inference model. The translation service processes the current question and selected source excerpts; the search function does not send conversation history. Initial runtime/model downloads also come from external hosting, so first use is not fully offline.
