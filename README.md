# urql React Suspense Error Cache Reproduction

<p>
  <a href="https://stackblitz.com/~/github.com/hushin-sandbox/urql-react-suspense-error-cache-repro">
    <img
      alt="Open in StackBlitz"
      src="https://img.shields.io/badge/open_in_stackblitz-1269D3?logo=stackblitz&style=for-the-badge"
    />
  </a>
</p>

## Overview

This repository demonstrates the error cache persistence issue in urql's React Suspense mode.

### Problem Description

When using urql with Suspense mode, the following behavior occurs:

1. When an error occurs, it is caught by the Error Boundary
2. Even after clicking the Error Boundary's reset button, the error result persists in urql's cache
3. Even with `requestPolicy: 'network-only'` configured, the cached error result continues to be used and no re-fetch is triggered
4. As a result, even when switching to a valid URL, the cached error continues to be thrown

### Reproduction Steps

1. Start the app (invalid URL is set by default)
2. Verify that the error is caught by the Error Boundary
3. Click the "Use Valid URL" button to switch to a valid URL
4. Click the "Try again" button to reset the Error Boundary
5. **Expected behavior**: Valid data should be displayed
6. **Actual behavior**: The cached error continues to be thrown repeatedly

This example demonstrates `urql`'s error cache persistence issue in React Suspense mode, as explained on the ["React/Preact" page of the "Basics"
documentation.](https://formidable.com/open-source/urql/docs/basics/react-preact/)

To run this example install dependencies and run the `start` script:

```sh
pnpm install
pnpm start
```

## File Structure

- [`src/App.jsx`](src/App.jsx) - urql client setup with URL switching UI
- [`src/PokemonList.jsx`](src/PokemonList.jsx) - Executes queries in Suspense mode and throws errors
- [`src/ErrorBoundary.jsx`](src/ErrorBoundary.jsx) - Catches errors and provides reset functionality
- [`src/Layout.jsx`](src/Layout.jsx) - Layout component combining Error Boundary and Suspense
