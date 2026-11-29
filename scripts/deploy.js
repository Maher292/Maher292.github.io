// Publishes the built site (./public) to the `gh-pages` branch, which GitHub Pages serves.
// Run `npm run build` first, then `npm run deploy`.
//
// The branch holds only the build output and is replaced on every deploy;
// the source code lives on `main`.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'public');

const git = (args, cwd) =>
  execFileSync('git', args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] })
    .toString()
    .trim();

if (!fs.existsSync(path.join(publicDir, 'index.html'))) {
  console.error('No build found in ./public. Run `npm run build` first.');
  process.exit(1);
}

const remote = git(['remote', 'get-url', 'origin'], root);
const name = git(['config', 'user.name'], root);
const email = git(['config', 'user.email'], root);
const nestedRepo = path.join(publicDir, '.git');

// Tell GitHub Pages to serve the files as they are (no Jekyll processing).
fs.writeFileSync(path.join(publicDir, '.nojekyll'), '');

fs.rmSync(nestedRepo, { recursive: true, force: true });
try {
  git(['init', '-q', '-b', 'gh-pages'], publicDir);
  git(['add', '-A'], publicDir);
  git(['-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-q', '-m', 'Deploy site'], publicDir);
  git(['push', '-f', remote, 'gh-pages'], publicDir);
  console.log('Published ./public to the gh-pages branch.');
} finally {
  fs.rmSync(nestedRepo, { recursive: true, force: true });
}
