# starter-themes

## 0.0.2

### Patch Changes

- Fix `getStoredTheme` ignoring the `storageKey` option — the initial theme state was always read from the `theme` localStorage key, even when a custom `storageKey` was configured.
