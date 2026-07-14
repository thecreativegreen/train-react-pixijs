import { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';

export const PixiComponent = () => {
  const pixiContainerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);

  useEffect(() => {
    if (!pixiContainerRef.current) return;

    // Create a new PIXI application
    const app = new PIXI.Application({
      width: 800,
      height: 600,
      backgroundColor: 0x1099bb,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });

    appRef.current = app;

    // Add the application to our container
    pixiContainerRef.current.appendChild(app.view);

    // Create a simple sprite (you can replace this with your own graphics)
    const bunny = PIXI.Sprite.from('https://pixijs.io/examples/assets/bunny.png');
    bunny.anchor.set(0.5);
    bunny.x = app.screen.width / 2;
    bunny.y = app.screen.height / 2;
    
    // Add the sprite to the stage
    app.stage.addChild(bunny);

    // Make it bounce around
    let speed = 2;
    const animate = () => {
      bunny.x += speed;
      if (bunny.x > app.screen.width || bunny.x < 0) {
        speed = -speed;
      }
    };

    app.ticker.add(animate);

    return () => {
      // Clean up on unmount
      app.destroy();
    };
  }, []);

  return (
    <div ref={pixiContainerRef} style={{ width: '100%', height: '100%' }} />
  );
};