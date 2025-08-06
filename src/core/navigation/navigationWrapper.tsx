import { createBrowserRouter } from 'react-router-dom';
import App from '../../feature/analyzePhase';

export const navigationWrapper = createBrowserRouter([
  {
    path: '/analizador-java',
    element: <App />,
  },
]); 