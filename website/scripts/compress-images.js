const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function compressImage(filePath) {
  const origBuffer = fs.readFileSync(filePath);
  const origSize = origBuffer.length;
  const ext = path.extname(filePath).toLowerCase();

  try {
    let outputBuffer;
    if (ext === '.jpg' || ext === '.jpeg') {
      outputBuffer = await sharp(origBuffer)
        .jpeg({ quality: 80, mozjpeg: true })
        .toBuffer();
    } else if (ext === '.png') {
      outputBuffer = await sharp(origBuffer)
        .png({ compressionLevel: 9, palette: true, quality: 85 })
        .toBuffer();
    } else {
      return;
    }

    if (outputBuffer.length < origSize) {
      fs.writeFileSync(filePath, outputBuffer);
      const saved = ((origSize - outputBuffer.length) / 1024).toFixed(1);
      const pct = (((origSize - outputBuffer.length) / origSize) * 100).toFixed(1);
      console.log(`Compressed ${path.basename(filePath)}: ${(origSize/1024).toFixed(1)}KB -> ${(outputBuffer.length/1024).toFixed(1)}KB (saved ${saved}KB, ${pct}%)`);
    } else {
      console.log(`Skipped ${path.basename(filePath)} (already optimal)`);
    }
  } catch (err) {
    console.error(`Error compressing ${filePath}:`, err.message);
  }
}

// Generate valid .ico file containing 16x16, 32x32, 48x48 PNG images
async function generateIco(srcPng, destIco) {
  const srcBuf = fs.readFileSync(srcPng);
  const sizes = [16, 32, 48];
  const pngBuffers = [];
  
  for (const s of sizes) {
    const buf = await sharp(srcBuf)
      .resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    pngBuffers.push({ size: s, buffer: buf });
  }

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);

  let offset = 6 + (16 * sizes.length);
  const dirEntries = [];

  for (const item of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(item.size === 256 ? 0 : item.size, 0);
    entry.writeUInt8(item.size === 256 ? 0 : item.size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(item.buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += item.buffer.length;
  }

  const icoBuffer = Buffer.concat([
    header,
    ...dirEntries,
    ...pngBuffers.map(p => p.buffer)
  ]);

  fs.writeFileSync(destIco, icoBuffer);
  console.log(`Generated favicon.ico: ${destIco} (${icoBuffer.length} bytes)`);
}

async function run() {
  const root = path.join(__dirname, '..');
  const logo1Path = path.join(root, 'public/logo1.png');

  // 1. Generate Favicons
  console.log('--- GENERATING FAVICONS ---');
  await generateIco(logo1Path, path.join(root, 'public/favicon.ico'));
  await generateIco(logo1Path, path.join(root, 'src/app/favicon.ico'));

  // Clean icon.png and apple-icon.png
  const logoBuf = fs.readFileSync(logo1Path);
  const icon192 = await sharp(logoBuf)
    .resize(192, 192, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
  fs.writeFileSync(path.join(root, 'src/app/icon.png'), icon192);
  fs.writeFileSync(path.join(root, 'public/icon.png'), icon192);

  const apple180 = await sharp(logoBuf)
    .resize(180, 180, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
  fs.writeFileSync(path.join(root, 'src/app/apple-icon.png'), apple180);

  // Clean any stray .tmp files
  const cleanTmp = (dir) => {
    fs.readdirSync(dir).forEach(f => {
      if (f.endsWith('.tmp')) {
        fs.unlinkSync(path.join(dir, f));
      }
    });
  };
  cleanTmp(path.join(root, 'public'));
  cleanTmp(path.join(root, 'public/images'));

  // 2. Compress All Images
  console.log('\n--- COMPRESSING IMAGES ---');
  const targetDirs = [
    path.join(root, 'public'),
    path.join(root, 'public/images')
  ];

  for (const dir of targetDirs) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isFile()) {
        const ext = path.extname(file).toLowerCase();
        if (['.jpg', '.jpeg', '.png'].includes(ext)) {
          await compressImage(fullPath);
        }
      }
    }
  }

  console.log('\nAll images compressed and favicons generated successfully!');
}

run().catch(console.error);
