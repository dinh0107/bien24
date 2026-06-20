const fs = require('fs');
const path = require('path');
const https = require('https');

const root = path.join(__dirname, '..');

const figmaDownloads = {
  'images/icons/chevron-down.svg': 'ab398dd0-3c10-4ee7-bf91-70804bd69bc9',
  'images/icons/search.svg': '53286739-eb71-4c48-8ed1-7f859e46b371',
  'images/icons/diamond.svg': '77744456-e868-40e7-a6ac-3780ccbe241e',
  'images/icons/commit-legal.svg': '1a8f48b0-430f-4a45-88fe-c7bf6203e60c',
  'images/icons/commit-price.svg': 'dbb142c1-5af3-4344-becc-72762e39467d',
  'images/icons/commit-secure.svg': '22d6838f-9285-400a-ad47-7bce3fdea0e3',
  'images/icons/pin.svg': '8d75398d-41f5-439c-9b8c-49c63f84812c',
  'images/icons/phone.svg': '7cd744a9-1118-4fe0-b11a-de85bc72d5bf',
  'images/icons/email.svg': '12d0f4a7-9ced-4a4a-a6f2-1f11a4bcb18d',
  'images/icons/cart.svg': '1a8f48b0-430f-4a45-88fe-c7bf6203e60c',
  'images/home/search-bar-bg.png': 'b3e6953a-51a7-4d58-8875-9cb955af9028',
  'images/home/stats-bg.png': '6514f409-1632-45d6-a7cf-1a4370ba8deb',
  'images/home/stats-sep.svg': 'e0fb168f-9e72-4245-a881-2b2a836ce972',
  'images/home/hero-photo.jpg': '3e0e426e-d999-4c55-b0d7-71d9207d8d77',
  'images/home/big-search-bg.png': '8ddb9c4b-bd92-4c1e-8ce6-241dc057cc78',
  'images/home/search-glow.png': '0371c423-be35-496d-8e61-3070eef4d793',
  'images/home/hero-bg-mask.svg': '7ec9da57-15e1-4359-9958-d0fa932771b4',
  'images/expert/expert-bg.jpg': '330e5e29-6df8-4fa8-a830-603bc28dfdfd',
  'images/menu/icon-plate.svg': 'd1047f93-49de-4802-88b5-a886f792ed27',
  'images/menu/icon-vip.svg': 'fff99ed1-328c-4163-97a1-fdcee3a0d31f',
  'images/menu/icon-map-1.svg': 'deab709d-33a0-4466-af19-9d3a264d3712',
  'images/menu/icon-map-2.svg': 'deab709d-33a0-4466-af19-9d3a264d3712',
  'images/menu/icon-map-3.svg': '32f34bb7-35a3-427d-a80d-955a165cd0fc',
  'images/menu/icon-map-4.svg': '32f34bb7-35a3-427d-a80d-955a165cd0fc',
  'images/footer/email.svg': '12d0f4a7-9ced-4a4a-a6f2-1f11a4bcb18d',
  'images/footer/phone.svg': '7cd744a9-1118-4fe0-b11a-de85bc72d5bf',
  'images/footer/social-zalo.svg': 'f5cf649d-eb50-4b6a-a27f-44d8df8901fc',
  'images/process/arrow.svg': '2ea4da74-e560-438e-8e38-3a84ab1f9c0c',
  'images/order-success/check-ring.png': 'e00a97eb-a073-4ce9-989c-0da9a412c59a',
  'images/order-success/check-circle.png': 'a165621a-96fe-4198-a054-86cbc59a0f81',
  'images/order-success/check-mark.svg': '6c34e465-112f-4897-8af3-0be56b52741e',
  'images/order-success/check-ring-ref.png': 'e00a97eb-a073-4ce9-989c-0da9a412c59a',
  'images/order-success/notice-icon.png': '9015ed41-79b3-4e6f-bde4-8bb8aa7bad46',
  'images/order-success/order-icon.png': '2f506d0d-eb04-4255-8667-93d067838912',
  'images/order-success/icon-customer.svg': 'e8e64432-1f58-4cdc-9ab0-250d41eed4e0',
  'images/404-page/search-car.png': 'fdc40b30-f1a1-4302-aa55-f864e672014d',
  'images/404-page/hero-glow.png': 'dc3168d0-e088-42f5-82ef-bc6ff00e99ba',
  'images/404-page/404-text.png': 'af41c859-06e8-441d-b88e-3324f5f4f43a',
  'images/catalog/search-glow-ellipse.png': '0371c423-be35-496d-8e61-3070eef4d793',
  'images/icons/search-lg.svg': '82470c8e-c32e-4bc9-8c67-6eec4d995a56',
  'images/icons/cart-add.svg': 'f564b034-42b4-46c5-9ab1-dea713f52685',
  'images/icons/calendar.svg': '6aaea558-60e3-4eef-862b-36502b36d3f2',
  'images/icons/commit-fast.svg': '2b6979e7-c88b-4202-ba5d-2b22993f574c',
  'images/tools/tool-decode.jpg': 'f913c582-94a0-420b-8649-d3e9f64dbee8',
  'images/tools/tool-price.jpg': 'dd73283b-c53b-44ba-a1e7-6c67e634c608',
  'images/tools/expert-photo.jpg': 'eff4a758-2691-46ce-8c91-4b1f30d4c91e',
  'images/press/vnexpress.png': 'c5fcc789-e22f-4246-8c06-8269fb326476',
  'images/press/dantri.png': 'ea493fe1-201e-4e84-8612-d80210b46743',
  'images/press/thanhnien.png': '7a8a60b5-8bac-4952-9771-6296d143f505',
  'images/press/cafef.png': '402e60c1-7555-4fbb-8f45-2622d9153a4b',
  'images/news/news-1.jpg': '6e1f14c0-1747-41a4-ab0e-e15893a6a929',
  'images/news/news-2.jpg': '5a515623-3941-4bb6-bfcf-303724b6e2fe',
  'images/catalog/icon-price-range.png': '1ba9ab3f-716d-40da-893e-1f476ee02acb',
  'images/expert-page/hero-bg.jpg': 'fe878033-79cf-4a05-a4b5-07fd2bf0407b',
};

const copyFallbacks = {
  'images/404-page/news-1.png': 'images/news/news-1.jpg',
  'images/404-page/news-2.png': 'images/news/news-2.jpg',
  'images/404-page/figma-ref.png': 'images/catalog/figma-ref-2616.png',
  'images/404-page/figma-ref-2.png': 'images/catalog/figma-ref-2616.png',
  'images/anh-banner.jpg': 'images/nen-ban-banner.jpg',
  'images/catalog/figma-ref-2613.png': 'images/catalog/figma-ref-2616.png',
  'images/thuml-cong-cu.jpg': 'images/tool.jpg',
  'images/thuml-cong-cu-2.jpg': 'images/tool-2.jpg',
  'images/news/hero.jpg': 'images/news/tin-lon.jpg',
  'images/news/post-1.jpg': 'images/cam-nang.jpg',
  'images/news/post-2.jpg': 'images/cam-nang-2.jpg',
  'images/news/side-thumb.jpg': 'images/cam-nang-3.jpg',
  'images/news/article/author.jpg': 'images/news/article/tac-gia.jpg',
  'images/news/article/comment.svg': 'images/icons/mess.svg',
  'images/process/step-arrow.svg': 'images/process/step-arrow.png',
  'images/icons/bag-dark.svg': 'images/icons/bag.svg',
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

function copyFile(srcRel, destRel) {
  const src = path.join(root, srcRel);
  const dest = path.join(root, destRel);
  if (!fs.existsSync(src)) return false;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return true;
}

(async () => {
  const log = [];

  for (const [rel, assetId] of Object.entries(figmaDownloads)) {
    const dest = path.join(root, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      await download(`https://www.figma.com/api/mcp/asset/${assetId}`, dest);
      log.push(`OK figma ${rel}`);
    } catch (err) {
      log.push(`FAIL figma ${rel} (${err.message})`);
    }
  }

  for (const [destRel, srcRel] of Object.entries(copyFallbacks)) {
    if (fs.existsSync(path.join(root, destRel))) continue;
    if (copyFile(srcRel, destRel)) log.push(`OK copy ${destRel} <= ${srcRel}`);
    else log.push(`MISS copy ${destRel}`);
  }

  const deleted = JSON.parse(fs.readFileSync(path.join(__dirname, 'deleted-images.json'), 'utf8'));
  const stillMissing = deleted.filter((rel) => !fs.existsSync(path.join(root, rel)));

  log.push('');
  log.push(`Still missing: ${stillMissing.length}`);
  stillMissing.forEach((rel) => log.push(`  ${rel}`));

  fs.writeFileSync(path.join(__dirname, 'restore-log.txt'), log.join('\n'), 'utf8');
  console.log(log.join('\n'));
})();
