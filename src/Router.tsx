import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { CalculatorPage } from './components/Calculator/Calculator';
import { HomePage } from './pages/Home.page';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/calculator-remont',
    element: <CalculatorPage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
