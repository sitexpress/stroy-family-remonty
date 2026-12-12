import { createBrowserRouter, Outlet } from 'react-router-dom';
import { Footer } from './components/Footer/Footer';
import Header from './components/Header/Header';
import { CalculatorPage } from './pages/Calculator.page';
import { CeilingCalculatorPage } from './pages/CeilingCalculator.page';
import { HomePage } from './pages/Home.page';
import { PortfolioPage } from './pages/Portfolio.page';

// 1. Создаем Layout
function Layout() {
  return (
    <>
      <Header /> {/* Теперь Header внутри роутера, Link будет работать */}
      <Outlet /> {/* Сюда будут рендериться ваши страницы */}
      <Footer />
    </>
  );
}

// 2. Добавляем Layout в router
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, // Оборачиваем все страницы в Layout
    children: [
      { index: true, element: <HomePage /> },
      { path: 'calculator-remont', element: <CalculatorPage /> },
      { path: 'calculator-ceiling', element: <CeilingCalculatorPage /> },
      { path: 'portfolio', element: <PortfolioPage /> },
    ],
  },
]);
