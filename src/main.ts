import { Application, Text, TextStyle, TextureSource } from 'pixi.js';
import './style.css';
import { BACKGROUND_COLOR, LOGICAL_HEIGHT, LOGICAL_WIDTH } from './config';

TextureSource.defaultOptions.scaleMode = 'nearest';

async function start(): Promise<void> {
  const container = document.getElementById('app');
  if (!container) {
    throw new Error('Missing #app element in index.html');
  }

  const app = new Application();
  await app.init({
    width: LOGICAL_WIDTH,
    height: LOGICAL_HEIGHT,
    background: BACKGROUND_COLOR,
    roundPixels: true,
    antialias: false,
    resolution: 1,
    autoDensity: false,
  });

  container.appendChild(app.canvas);

  const title = new Text({
    text: 'OWASP LLM: The Card Game',
    style: new TextStyle({
      fill: '#f4f1ff',
      fontFamily: 'monospace',
      fontSize: 16,
      align: 'center',
    }),
  });
  title.anchor.set(0.5);
  title.x = LOGICAL_WIDTH / 2;
  title.y = LOGICAL_HEIGHT / 2;

  app.stage.addChild(title);
}

start().catch((err: unknown) => {
  console.error('Failed to start game:', err);
});
