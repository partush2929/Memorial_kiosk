// Minimal ffmpeg usage: validate video file (MP4)
const ffmpegPath = require('@ffmpeg-installer/ffmpeg').path;
const { spawn } = require('child_process');

function validateVideo(filePath) {
  return new Promise((resolve, reject) => {
    const ffprobe = spawn(ffmpegPath, ['-v', 'error', '-i', filePath, '-f', 'null', '-']);
    ffprobe.on('close', (code) => {
      resolve(code === 0);
    });
    ffprobe.on('error', reject);
  });
}

module.exports = { validateVideo };
