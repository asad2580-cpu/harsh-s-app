import sharp from 'sharp';

const sizes = [192, 512];

const svg = Buffer.from(`
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="80" fill="#111111"/>
  <text 
    x="256" 
    y="300" 
    font-size="220" 
    text-anchor="middle" 
    fill="#c8a96e"
    font-family="serif"
  >C</text>
</svg>
`);

for (const size of sizes) {
  await sharp(svg)
    .resize(size, size)
    .png()
    .toFile(`public/icon-${size}.png`);
  console.log(`Generated icon-${size}.png`);
}