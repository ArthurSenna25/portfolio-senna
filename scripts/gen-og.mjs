// Gera public/og.png (1200x630): fundo #04060C, brilho azul, título e a foto do hero.
// Uso: node scripts/gen-og.mjs
import sharp from "sharp";

const W = 1200;
const H = 630;
const FACE_H = 600;

const face = await sharp("public/avatar-eyes/face_full.webp")
  .resize({ height: FACE_H })
  .png()
  .toBuffer();
const faceMeta = await sharp(face).metadata();
// Máscara radial: funde as bordas da foto com o fundo (some a moldura retangular).
const fw = faceMeta.width ?? 450;
const mask = Buffer.from(
  `<svg width="${fw}" height="${FACE_H}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="m" cx="50%" cy="46%" r="52%"><stop offset=".6" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="${fw}" height="${FACE_H}" fill="url(#m)"/></svg>`,
);
const softFace = await sharp(face)
  .composite([{ input: await sharp(mask).png().toBuffer(), blend: "dest-in" }])
  .png()
  .toBuffer();

const bg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g" cx="78%" cy="45%" r="55%">
      <stop offset="0" stop-color="#4C7DFF" stop-opacity=".38"/>
      <stop offset="1" stop-color="#4C7DFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#04060C"/>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <circle cx="86" cy="96" r="9" fill="#62E6FF"/>
  <text x="112" y="106" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="30" letter-spacing="7" fill="#EAF1FF">SENNA</text>
  <text x="76" y="360" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="150" letter-spacing="-6" fill="#EAF1FF">Senna</text>
  <text x="80" y="440" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="46" fill="#62E6FF">Desenvolvedor Full Stack</text>
  <text x="80" y="510" font-family="Arial, Helvetica, sans-serif" font-weight="600" font-size="34" fill="#C9D3EA">Finalista Hack Brasil 2026</text>
</svg>`;

await sharp(Buffer.from(bg))
  .composite([{ input: softFace, left: W - (faceMeta.width ?? 450) - 40, top: H - FACE_H }])
  .png({ compressionLevel: 9 })
  .toFile("public/og.png");

console.log("public/og.png gerado");
