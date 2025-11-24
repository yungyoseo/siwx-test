import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppKitProvider } from './AppKitProvider.tsx'

import { Buffer } from 'buffer';
window.Buffer = Buffer;

import process from 'process';
window.process = process;


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppKitProvider>
      <App />
    </AppKitProvider>
  </StrictMode>,
)
