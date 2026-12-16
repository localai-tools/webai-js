# WebAI.js website

The landing page has three browser examples. The [supported models table](app/supported-models/)
includes precision, device, acceleration, reference speed, download size,
model terms and copyable setup code. Search and CSV export run locally.

## Run locally

Use Node.js 22 or later. From this directory run the following commands.

```sh
npm ci
npm run dev
```

Open [the homepage](http://localhost:3000) or [the model table](http://localhost:3000/supported-models).
For a production build, run `npm run build`, then `npm run typecheck`, `npm run lint` and `npm start`.
To test the running preview, install Chromium with `npx playwright install chromium`
or point `CHROME_PATH` to Chrome. Run `npm run test:browser` from a second terminal.

## Catalog and measurements

The site uses the SDK’s verified prebuilt workers and a [catalog snapshot](data/supported-models.json).
The snapshot records tested configurations for the matching SDK release.
Update the snapshot and local provider images together when changing worker versions.
Provider names and images identify the original providers. They retain their respective rights.

Reference speed uses the LocalAI Tools comparison benchmark for that model,
precision and device. Compare speeds within the same task. Higher throughput
or shorter inference time is faster. ≈ marks an estimated rate. Missing results
appear as “Not measured”. The separate Inference column shows the minimum
and maximum from passing SDK tests. Inputs and hardware may differ.
These values do not measure the effect of turning on acceleration.

Acceleration is free wherever supported and off by default. Expanding a row
lets you opt into acceleration in the example. “Check at runtime” means the
worker must check the current device. The page never starts an inference job.

## Optional SDK downloads

To serve the two reviewed SDK archives, place them in `output/webai-open-source/`
at the repository root. The build checks both SHA-256 hashes in
[the release metadata](lib/sdk-release.json). It hides direct downloads if
the archives are absent. The SDK license is always available.
