const path = require('path');
const { buildSync } = require('esbuild');

const projectRoot = path.resolve(__dirname, '..');

buildSync({
    entryPoints: [path.join(__dirname, 'piper-entry.js')],
    bundle: true,
    format: 'esm',
    platform: 'browser',
    target: 'es2020',
    external: ['fs', 'path'],
    outfile: path.join(projectRoot, 'www', 'piper-tts.js')
});
