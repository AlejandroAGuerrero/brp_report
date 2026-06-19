import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Función para resetear el scroll
    const resetScroll = () => {
      const mainElement = document.querySelector('main');
      if (mainElement) {
        // Resetear el scroll del contenedor principal
        mainElement.scrollTop = 0;
        
        // También resetear el scroll de la ventana por si acaso
        window.scrollTo(0, 0);
      }
    };

    // Ejecutar inmediatamente
    resetScroll();

    // También ejecutar después de un breve retraso para asegurar que el contenido se haya cargado
    const timeoutId = setTimeout(resetScroll, 100);

    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null;
}

export default ScrollToTop; 