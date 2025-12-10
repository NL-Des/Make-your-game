let frames = 0;
let fps = 0;
let newLastTime = performance.now();

export function measureFPS(timestamp) {
  frames++;

  if (timestamp > newLastTime + 1000) {
    fps = frames;
    frames = 0;
    newLastTime = timestamp;

    console.log("FPS:", fps);
  }
}
