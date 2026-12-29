import { RouterProvider } from 'react-router';
import { useEffect } from 'react';
import { GameProvider } from './context/GameContext';
import { router } from './routes';

export default function App() {
  useEffect(() => {
    // Set viewport-fit=cover for iOS safe area support
    let metaViewport = document.querySelector('meta[name="viewport"]');
    if (!metaViewport) {
      metaViewport = document.createElement('meta');
      metaViewport.setAttribute('name', 'viewport');
      document.head.appendChild(metaViewport);
    }
    const currentContent = metaViewport.getAttribute('content') || '';
    if (!currentContent.includes('viewport-fit=cover')) {
      const newContent = currentContent ? `${currentContent}, viewport-fit=cover` : 'width=device-width, initial-scale=1.0, viewport-fit=cover';
      metaViewport.setAttribute('content', newContent);
    }
  }, []);

  return (
    <GameProvider>
      <RouterProvider router={router} />
    </GameProvider>
  );
}