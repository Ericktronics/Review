import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/figtree/wght.css';
import '@fontsource/ibm-plex-mono/400.css';
import './index.css';
import App from './App';
import { DataToggle } from './dev/DataToggle';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Missing #root element');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
    {import.meta.env.DEV && <DataToggle />}
  </StrictMode>
);
