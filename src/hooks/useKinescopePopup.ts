import { useEffect } from 'react';

export function useKinescopePopup() {
  useEffect(() => {
    const scriptSrc = 'https://kinescope.io/sHfx4jizqoH7twspXMMULu/popup.js?aspect_ratio=67/119';
    
    // Проверяем, не загружен ли уже скрипт, чтобы избежать дублирования
    if (document.querySelector(`script[src="${scriptSrc}"]`)) {
      return;
    }

    const script = document.createElement('script');
    script.src = scriptSrc;
    script.async = true;
    script.type = 'text/javascript';
    
    // Добавляем скрипт в body
    document.body.appendChild(script);

    // Очистка при размонтировании компонента (опционально)
    return () => {
      // Если скрипт нужно удалить при уходе со страницы, раскомментируйте:
      // const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);
      // if (existingScript) {
      //   document.body.removeChild(existingScript);
      // }
    };
  }, []);
}