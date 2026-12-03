import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumAdmin } from './components/MuseumAdmin';

createRoot(document.getElementById('root')!).render(<StrictMode><MuseumAdmin /></StrictMode>);
