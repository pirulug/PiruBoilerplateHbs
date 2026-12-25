# CHANGELOG

## v5.0.0 - 25/12/2026

- Upgrade Webpack (`5.114.4`), Webpack CLI (`8.0.0`), Webpack Dev Server (`6.4.1`), Babel (`8.x`), Bootstrap (`5.3.9`), FontAwesome (`7.3.1`), `sass-loader` (`17.2.0`), `copy-webpack-plugin` (`14.0.0`) and remaining dependencies
- Replace deprecated `node-sass` with Dart Sass (`sass@^1`) and migrate `src/scss/app.scss` from `@import` to `@use`
- Silence third-party Sass deprecation warnings via `sassOptions.quietDeps`
- Update `.babelrc` for Babel 8 compatibility
- Reorganize build output so all static resources (`css`, `js`, `fonts`, `img`, `libs`) are placed under `dist/assets/`
- Replace blog starter templates with clean boilerplate pages (`index.hbs`, `about.hbs`) and reusable `components/feature-card.hbs`
- Add Bootstrap 5.3 Light / Dark / Auto theme switcher (`src/js/modules/theme.js`) with `localStorage` persistence and no-flash initialization

## v4.0.0 - 24/09/2022

- Delete `filemanager-webpack-plugin`
- Upgrade to Webpack v5.74.0
- Upgrade to Bootstrap v5.2.0
- Add `js-beautify`
- Upgrade dependencies
