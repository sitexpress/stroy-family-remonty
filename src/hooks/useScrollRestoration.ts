import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export function useScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const scrollPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    // 1. Сохраняем позицию скролла при уходе со страницы (перед переходом)
    const saveScrollPosition = () => {
      scrollPositions.current[location.key] = window.scrollY;
      // Сохраняем в sessionStorage, чтобы данные не терялись при перезагрузке
      sessionStorage.setItem('scroll_positions', JSON.stringify(scrollPositions.current));
    };

    window.addEventListener('beforeunload', saveScrollPosition);

    // 2. Восстанавливаем позицию при возврате (POP - это кнопка "Назад" в браузере или navigate(-1))
    if (navigationType === 'POP') {
      const savedPositions = sessionStorage.getItem('scroll_positions');
      if (savedPositions) {
        scrollPositions.current = JSON.parse(savedPositions);
        const savedPosition = scrollPositions.current[location.key];

        if (savedPosition) {
          // Небольшая задержка, чтобы DOM успел отрисоваться
          setTimeout(() => {
            window.scrollTo({ top: savedPosition, behavior: 'instant' });
          }, 100);
        }
      }
    } else {
      // При обычном клике на ссылку (PUSH) скроллим наверх
      window.scrollTo(0, 0);
    }

    return () => {
      saveScrollPosition(); // Сохраняем позицию при размонтировании компонента
      window.removeEventListener('beforeunload', saveScrollPosition);
    };
  }, [location.key, navigationType]);
}
