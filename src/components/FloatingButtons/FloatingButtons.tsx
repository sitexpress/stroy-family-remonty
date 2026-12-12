import { useState, useEffect } from 'react';
import { IconArrowUp, IconBrandWhatsapp } from '@tabler/icons-react';
import { Box, ActionIcon, Transition, Tooltip } from '@mantine/core';

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buttonStyle = {
    backgroundColor: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transition: 'all 0.2s ease',
    border: '1px solid rgba(255,255,255,0.5)',
    '&:hover': {
      transform: 'scale(1.1) translateY(-2px)',
      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
    },
  };

  return (
    <Box
      style={{
        position: 'fixed',
        right: '15px',
        bottom: '15px',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end', // Выравнивание всего блока вправо
        gap: '12px',
      }}
    >
      {/* Обертка для кнопки "Наверх", чтобы Transition работал ровно по правому краю */}
      <Box
        mr="sm"
        style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', overflow: 'hidden' }}
      >
        <Transition
          mounted={showScrollTop}
          transition="slide-left"
          duration={400}
          timingFunction="ease"
        >
          {(styles) => (
            <Tooltip label="Наверх" position="left" withArrow>
              <ActionIcon
                size={52}
                radius="xl"
                onClick={scrollToTop}
                style={{
                  ...styles,
                  ...buttonStyle,
                  backgroundColor: '#242424',
                  color: '#fff',
                  border: 'none',
                  opacity: 0.9,
                }}
              >
                <IconArrowUp size={24} />
              </ActionIcon>
            </Tooltip>
          )}
        </Transition>
      </Box>

      {/* Капсула с мессенджерами */}
      <Box
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          padding: '8px',
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(12px)',
          borderRadius: '40px',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
        }}
      >
        {/* Кнопка MAX */}
        <Tooltip label="Написать в MAX" position="left" withArrow>
          <ActionIcon
            size={52}
            radius="xl"
            variant="default"
            style={{ ...buttonStyle, border: 'none', padding: 0, overflow: 'hidden' }}
            onClick={() => window.open('https://max.ru', '_blank')}
          >
            <img src="/images/max.jpg" alt="max" style={{ height: '52px', width: '52px' }} />
          </ActionIcon>
        </Tooltip>

        {/* Кнопка WhatsApp */}
        <Tooltip label="Написать в WhatsApp" position="left" withArrow>
          <ActionIcon
            size={52}
            radius="xl"
            variant="default"
            style={{
              ...buttonStyle,
              backgroundColor: '#25D366',
              border: 'none',
              color: '#fff',
            }}
            onClick={() => window.open('https://wa.me/79000000000', '_blank')}
          >
            <IconBrandWhatsapp size={45} stroke={1.5} />
          </ActionIcon>
        </Tooltip>
      </Box>
    </Box>
  );
}
