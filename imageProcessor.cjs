// Minimal sharp usage: generate a thumbnail from an image (CommonJS)
const sharp = require('sharp');
const path = require('path');

async function generateThumbnail(inputPath, outputPath) {
  await sharp(inputPath)
    .resize(200, 200, { fit: 'cover' })
    .toFile(outputPath);
}

module.exports = { generateThumbnail };
