/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */

const React = require('react');

// Apply the visitor's saved colour version before the page paints, so there is no flash of
// the default colours. The storage key matches THEME_STORAGE_KEY in components/themeSwitcher.js.
const applySavedTheme = `
(function () {
  try {
    var theme = window.localStorage.getItem('theme');
    if (theme) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  } catch (e) {}
})();
`;

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    React.createElement('script', {
      key: 'apply-saved-theme',
      dangerouslySetInnerHTML: { __html: applySavedTheme },
    }),
  ]);
};
