// Regenerates the logo (used for the favicon and web manifest) and the social share image
// from the colours in src/config.js. Run with `node scripts/make-brand-images.js`
// after changing the main colour.
const path = require('path');
const sharp = require('sharp');
const { colors } = require('../src/config');

const root = path.join(__dirname, '..');
const accent = colors.green;
const background = colors.navy;

// Same hexagon and "M" as src/components/icons/logo.js.
const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="18" fill="${background}"/>
  <g transform="translate(11, 5)" fill="none" stroke="${accent}" stroke-width="5"
     stroke-linecap="round" stroke-linejoin="round">
    <polygon points="39 0 0 22 0 67 39 90 78 68 78 23"/>
  </g>
  <path transform="translate(11, 5)" fill="${accent}"
    d="M27,61 L27,30.3 L32.4,30.3 L39,50.2 L45.6,30.3 L51,30.3 L51,61 L46.2,61 L46.2,39.6 L40.9,55.6 L37.1,55.6 L31.8,39.6 L31.8,61 Z"/>
</svg>`;

const shareSvg = (width, height) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${background}"/>
  <rect x="90" y="150" width="70" height="6" fill="${accent}"/>
  <text x="90" y="290" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="700"
        fill="#ead9dc">Maher Mohamad</text>
  <text x="90" y="372" font-family="Segoe UI, Arial, sans-serif" font-size="46" fill="#a8959a">Full Stack Developer</text>
  <text x="90" y="470" font-family="Consolas, monospace" font-size="30" fill="${accent}">C# .NET  /  Angular  /  Azure</text>
</svg>`;

const run = async () => {
  await sharp(Buffer.from(logoSvg))
    .png()
    .toFile(path.join(root, 'src', 'images', 'logo.png'));
  await sharp(Buffer.from(shareSvg(1200, 630)))
    .png()
    .toFile(path.join(root, 'static', 'og.png'));
  await sharp(Buffer.from(shareSvg(2400, 1260)))
    .png()
    .toFile(path.join(root, 'static', 'og@2x.png'));
  console.log('Wrote src/images/logo.png, static/og.png, static/og@2x.png');
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
