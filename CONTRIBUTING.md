# Contributing to WebAI.js

Start with Node.js 22 or later and run `npm ci` and `npm test` in the project root.
The SDK has no runtime npm dependencies.

## Where to make changes

- [src/webai.ts](src/webai.ts) implements the public API. [src/index.ts](src/index.ts) exports it.
- [src/managers/](src/managers/) handles worker startup, the request queue, and the model lifecycle.
- [src/utils/](src/utils/) contains public types, errors, and browser helpers.
- [scripts/webai-workers.mjs](scripts/webai-workers.mjs) copies selected workers and notices into an app.

Run `npm run build` to regenerate `dist/`. The build checks the prebuilt browser modules against their checksums before copying them. The editable part of this project is the SDK and its tooling. To experiment with an independent worker, use the [workerPath option](README.md#troubleshooting) in a test app.

## Before opening a pull request

1. Add a regression test for a bug fix or a short usage example for a new API. Keep browser inputs on the device and avoid adding analytics or credentials.
2. Run `npm test`. For browser changes, also try the [quickstart](README.md#install-and-try-a-worker) with the tarball from `npm pack`.
3. Describe the behavior you changed and the checks you ran. Include the browser, model ID, precision, and device when they affect the result.

Use synthetic or public inputs in reports. Leave out private recordings, prompts, tokens, and local paths. Contributions to the SDK use [0BSD](LICENSE). Keep applicable [third-party notices](THIRD_PARTY_NOTICES.md) intact.
