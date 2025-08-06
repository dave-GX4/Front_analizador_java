import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom';
import { navigationWrapper } from './core/navigation/navigationWrapper';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={navigationWrapper} />
  </StrictMode>,
)
