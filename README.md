# simple-js-app

A minimal JavaScript (Node.js) app with a standard GitHub Actions CI workflow.

```sh
npm ci
npm start        # run the app
npm run build    # copy src -> dist
npm test         # run tests (node:test)
```

CI runs build and test on Node 18, 20 and 22 for every push and pull request to `main`.

## Auto-merge

Pull requests to `main` are merged automatically when Garnet Runtime Review reports no new runtime behavior for the latest commit and CI passes. PRs that change `.github/` always need a person. See `.github/workflows/garnet-automerge.yml`.
