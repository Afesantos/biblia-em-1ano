const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function generateAssets() {
  const root = __dirname;
  const masterSplash = path.join(root, 'android/app/src/main/res/drawable/splash.png');
  const baseRes = path.join(root, 'android/app/src/main/res');

  if (!fs.existsSync(masterSplash)) {
    console.error('Master splash not found at:', masterSplash);
    return;
  }

  console.log('Using master splash from:', masterSplash);

  // Targets for portrait
  const portTargets = [
    { dir: 'drawable-port-ldpi', w: 240, h: 320 },
    { dir: 'drawable-port-mdpi', w: 320, h: 480 },
    { dir: 'drawable-port-hdpi', w: 480, h: 800 },
    { dir: 'drawable-port-xhdpi', w: 720, h: 1280 },
    { dir: 'drawable-port-xxhdpi', w: 960, h: 1600 },
    { dir: 'drawable-port-xxxhdpi', w: 1280, h: 1920 },
    { dir: 'drawable-port-night-ldpi', w: 240, h: 320 },
    { dir: 'drawable-port-night-mdpi', w: 320, h: 480 },
    { dir: 'drawable-port-night-hdpi', w: 480, h: 800 },
    { dir: 'drawable-port-night-xhdpi', w: 720, h: 1280 },
    { dir: 'drawable-port-night-xxhdpi', w: 960, h: 1600 },
    { dir: 'drawable-port-night-xxxhdpi', w: 1280, h: 1920 }
  ];

  // Targets for landscape
  const landTargets = [
    { dir: 'drawable-land-ldpi', w: 623, h: 491 },
    { dir: 'drawable-land-mdpi', w: 623, h: 491 },
    { dir: 'drawable-land-hdpi', w: 800, h: 480 },
    { dir: 'drawable-land-xhdpi', w: 1280, h: 720 },
    { dir: 'drawable-land-xxhdpi', w: 1600, h: 960 },
    { dir: 'drawable-land-xxxhdpi', w: 1920, h: 1280 },
    { dir: 'drawable-land-night-ldpi', w: 623, h: 491 },
    { dir: 'drawable-land-night-mdpi', w: 623, h: 491 },
    { dir: 'drawable-land-night-hdpi', w: 800, h: 480 },
    { dir: 'drawable-land-night-xhdpi', w: 1280, h: 720 },
    { dir: 'drawable-land-night-xxhdpi', w: 1600, h: 960 },
    { dir: 'drawable-land-night-xxxhdpi', w: 1920, h: 1280 },
    { dir: 'drawable-night', w: 480, h: 800 }
  ];

  const allTargets = [...portTargets, ...landTargets];

  for (const t of allTargets) {
    const targetDir = path.join(baseRes, t.dir);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    const targetFile = path.join(targetDir, 'splash.png');

    // Proporções otimizadas para visibilidade 100% completa em qualquer tela
    const isPort = t.dir.includes('port') || t.w < t.h;
    const maxLogoDim = isPort
      ? Math.min(t.w * 0.52, t.h * 0.35)
      : Math.min(t.w * 0.32, t.h * 0.52);

    const logoBuffer = await sharp(masterSplash)
      .resize({
        width: Math.round(maxLogoDim),
        height: Math.round(maxLogoDim),
        fit: 'inside'
      })
      .toBuffer();

    await sharp({
      create: {
        width: t.w,
        height: t.h,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      }
    })
      .composite([{
        input: logoBuffer,
        gravity: 'center'
      }])
      .png()
      .toFile(targetFile);

    console.log(`Generated ${t.dir}/splash.png (${t.w}x${t.h})`);
  }

  // Gera splash_icon_with_text.png dimensionado para a máscara circular do Android 12+ (API 31+)
  // A máscara circular tem diâmetro de 2/3 (682px). Logo em 480x480 centralizado cabe 100% sem cortes!
  const splashIconPath = path.join(baseRes, 'drawable', 'splash_icon_with_text.png');
  const innerLogo = await sharp(masterSplash)
    .resize(480, 480, { fit: 'contain' })
    .toBuffer();

  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 0 }
    }
  })
    .composite([{
      input: innerLogo,
      gravity: 'center'
    }])
    .png()
    .toFile(splashIconPath);
  console.log('Updated drawable/splash_icon_with_text.png (Safe zone Android 12)');

  console.log('All native splash assets successfully generated!');
}

generateAssets().catch(err => {
  console.error('Error generating assets:', err);
  process.exit(1);
});
