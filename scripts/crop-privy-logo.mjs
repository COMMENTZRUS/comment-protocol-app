/**
 * Crops white/light gray border from public/privy-logo-raw.png
 * and saves the result as public/privy-logo.png (for use as /privy-logo.png URL).
 * Run: node scripts/crop-privy-logo.mjs
 * (Requires: npm install sharp --save-dev)
 */
import sharp from 'sharp';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const inputPath = path.join(root, 'public', 'privy-logo-raw.png');
const outputPath = path.join(root, 'public', 'privy-logo.png');

if (!existsSync(inputPath)) {
  console.error('Missing public/privy-logo-raw.png — copy your logo there first, then run this script.');
  process.exit(1);
}

try {
  await sharp(inputPath)
    .trim({ threshold: 15 })
    .toFile(outputPath);
  console.log('Cropped logo saved to public/privy-logo.png');
  console.log('Use URL: https://your-vercel-domain.vercel.app/privy-logo.png (or /privy-logo.png on your site)');
} catch (err) {
  console.error('Crop failed:', err.message);
  process.exit(1);
}
