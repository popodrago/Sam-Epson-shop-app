import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const svgPath = path.join(__dirname, '../public/pwa-512x512.svg');
const publicDir = path.join(__dirname, '../public');

// SVG string for Desktop Screenshot (1280x720)
const desktopSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE58F"/>
      <stop offset="50%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#AA7C11"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>

  <rect width="1280" height="720" fill="#090D16"/>
  <rect width="1280" height="64" fill="#0F172A"/>
  <rect y="63" width="1280" height="1" fill="#334155"/>
  <text x="40" y="42" fill="url(#gold)" font-family="sans-serif" font-weight="900" font-size="22" letter-spacing="2">SAM EPSON</text>
  <text x="180" y="40" fill="#94A3B8" font-family="sans-serif" font-size="14">Printheads &amp; Motherboards</text>
  <text x="380" y="40" fill="#94A3B8" font-family="sans-serif" font-size="14">Maintenance Kits</text>
  <text x="530" y="40" fill="#94A3B8" font-family="sans-serif" font-size="14">Technical Hub</text>
  <rect x="1100" y="16" width="140" height="32" rx="6" fill="url(#gold)"/>
  <text x="1170" y="37" text-anchor="middle" fill="#0A0A0E" font-family="sans-serif" font-weight="700" font-size="13">Request Part</text>

  <rect x="40" y="90" width="1200" height="200" rx="16" fill="url(#cardGrad)" stroke="#334155" stroke-width="1"/>
  <text x="80" y="145" fill="#F8FAFC" font-family="sans-serif" font-weight="800" font-size="32">Genuine Epson &amp; Brother Technical Spares</text>
  <text x="80" y="180" fill="#94A3B8" font-family="sans-serif" font-size="16">Directly supplied in Kigali, Rwanda. Engineered to endure standard and heavy-duty print demands.</text>
  <rect x="80" y="210" width="160" height="42" rx="8" fill="url(#gold)"/>
  <text x="160" y="236" text-anchor="middle" fill="#0A0A0E" font-family="sans-serif" font-weight="700" font-size="14">Explore Parts Catalog</text>

  <rect x="40" y="320" width="373" height="350" rx="12" fill="url(#cardGrad)" stroke="#1E293B" stroke-width="2"/>
  <rect x="60" y="340" width="333" height="180" rx="8" fill="#090D16"/>
  <text x="226" y="435" text-anchor="middle" fill="url(#gold)" font-family="sans-serif" font-weight="700" font-size="18">Epson L3110 / L3150 Printhead</text>
  <text x="60" y="550" fill="#F8FAFC" font-family="sans-serif" font-weight="700" font-size="16">Epson L3110 Original Printhead</text>
  <text x="60" y="575" fill="#64748B" font-family="sans-serif" font-size="14">Part # F108010 • High precision nozzle array</text>
  <text x="60" y="630" fill="url(#gold)" font-family="sans-serif" font-weight="800" font-size="20">125,000 RWF</text>

  <rect x="453" y="320" width="373" height="350" rx="12" fill="url(#cardGrad)" stroke="#1E293B" stroke-width="2"/>
  <rect x="473" y="340" width="333" height="180" rx="8" fill="#090D16"/>
  <text x="639" y="435" text-anchor="middle" fill="url(#gold)" font-family="sans-serif" font-weight="700" font-size="18">L805 Mainboard PCB</text>
  <text x="473" y="550" fill="#F8FAFC" font-family="sans-serif" font-weight="700" font-size="16">Epson L805 Formatter Board</text>
  <text x="473" y="575" fill="#64748B" font-family="sans-serif" font-size="14">Tested factory mother logic board</text>
  <text x="473" y="630" fill="url(#gold)" font-family="sans-serif" font-weight="800" font-size="20">85,000 RWF</text>

  <rect x="866" y="320" width="373" height="350" rx="12" fill="url(#cardGrad)" stroke="#1E293B" stroke-width="2"/>
  <rect x="886" y="340" width="333" height="180" rx="8" fill="#090D16"/>
  <text x="1052" y="435" text-anchor="middle" fill="url(#gold)" font-family="sans-serif" font-weight="700" font-size="18">EcoTank Maintenance Box</text>
  <text x="886" y="550" fill="#F8FAFC" font-family="sans-serif" font-weight="700" font-size="16">C9345 Ink Maintenance Tank</text>
  <text x="886" y="575" fill="#64748B" font-family="sans-serif" font-size="14">Genuine absorber pad kit with IC chip</text>
  <text x="886" y="630" fill="url(#gold)" font-family="sans-serif" font-weight="800" font-size="20">35,000 RWF</text>
</svg>
`;

// SVG string for Mobile Screenshot (750x1334)
const mobileSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750 1334" width="750" height="1334">
  <defs>
    <linearGradient id="goldM" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE58F"/>
      <stop offset="50%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#AA7C11"/>
    </linearGradient>
    <linearGradient id="cardGradM" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>

  <rect width="750" height="1334" fill="#090D16"/>
  <rect width="750" height="110" fill="#0F172A"/>
  <rect y="109" width="750" height="1" fill="#334155"/>
  <text x="32" y="70" fill="url(#goldM)" font-family="sans-serif" font-weight="900" font-size="32" letter-spacing="2">SAM EPSON</text>
  <rect x="580" y="38" width="130" height="48" rx="8" fill="url(#goldM)"/>
  <text x="645" y="68" text-anchor="middle" fill="#0A0A0E" font-family="sans-serif" font-weight="700" font-size="18">Request</text>

  <rect x="32" y="140" width="686" height="240" rx="16" fill="url(#cardGradM)" stroke="#334155" stroke-width="1"/>
  <text x="64" y="210" fill="#F8FAFC" font-family="sans-serif" font-weight="800" font-size="34">Printer Parts &amp; Spares</text>
  <text x="64" y="255" fill="#94A3B8" font-family="sans-serif" font-size="22">Kigali technical hub for Epson &amp; Brother</text>
  <rect x="64" y="295" width="220" height="52" rx="10" fill="url(#goldM)"/>
  <text x="174" y="328" text-anchor="middle" fill="#0A0A0E" font-family="sans-serif" font-weight="700" font-size="20">View Products</text>

  <rect x="32" y="410" width="686" height="410" rx="16" fill="url(#cardGradM)" stroke="#1E293B" stroke-width="2"/>
  <rect x="60" y="438" width="630" height="210" rx="12" fill="#090D16"/>
  <text x="375" y="555" text-anchor="middle" fill="url(#goldM)" font-family="sans-serif" font-weight="700" font-size="26">Epson Printhead F108010</text>
  <text x="60" y="685" fill="#F8FAFC" font-family="sans-serif" font-weight="700" font-size="24">L3110 / L3150 Original Printhead</text>
  <text x="60" y="720" fill="#64748B" font-family="sans-serif" font-size="20">Original micro-piezo nozzle assembly</text>
  <text x="60" y="780" fill="url(#goldM)" font-family="sans-serif" font-weight="800" font-size="28">125,000 RWF</text>

  <rect x="32" y="850" width="686" height="410" rx="16" fill="url(#cardGradM)" stroke="#1E293B" stroke-width="2"/>
  <rect x="60" y="878" width="630" height="210" rx="12" fill="#090D16"/>
  <text x="375" y="995" text-anchor="middle" fill="url(#goldM)" font-family="sans-serif" font-weight="700" font-size="26">L805 Mainboard Logic PCB</text>
  <text x="60" y="1125" fill="#F8FAFC" font-family="sans-serif" font-weight="700" font-size="24">Epson L805 Formatter Board</text>
  <text x="60" y="1160" fill="#64748B" font-family="sans-serif" font-size="20">Factory tested motherboard</text>
  <text x="60" y="1220" fill="url(#goldM)" font-family="sans-serif" font-weight="800" font-size="28">85,000 RWF</text>
</svg>
`;

async function generateIcons() {
  console.log('Generating PNG icons and screenshots from SVG...');
  
  // 192x192
  await sharp(svgPath)
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'pwa-192x192.png'));
    
  // 512x512
  await sharp(svgPath)
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'pwa-512x512.png'));

  // Apple touch icon (180x180)
  await sharp(svgPath)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));

  // Maskable 512x512 (with padding for mask safe area)
  await sharp(svgPath)
    .resize(410, 410)
    .extend({
      top: 51,
      bottom: 51,
      left: 51,
      right: 51,
      background: { r: 10, g: 10, b: 14, alpha: 1 }
    })
    .png()
    .toFile(path.join(publicDir, 'pwa-maskable-512x512.png'));

  // Desktop Screenshot (1280x720)
  await sharp(Buffer.from(desktopSvg))
    .png()
    .toFile(path.join(publicDir, 'screenshot-desktop.png'));

  // Mobile Screenshot (750x1334)
  await sharp(Buffer.from(mobileSvg))
    .png()
    .toFile(path.join(publicDir, 'screenshot-mobile.png'));

  console.log('All PWA PNG icons and screenshots generated successfully!');
}

generateIcons().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});

