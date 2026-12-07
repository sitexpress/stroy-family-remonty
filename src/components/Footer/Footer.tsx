import { Container, Group, Anchor, Text, Divider, rem } from '@mantine/core';

export function Footer() {
  const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  // Хелпер для смены цвета ссылок при наведении
  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.color = '#c34a36';
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.color = '#fff'; // Возврат к белому цвету
  };

  // Стили для логотипа (Белый текст, белая обводка, черный фон под ним для контраста)
  const logoStyle = {
    fontWeight: 900,
    fontSize: '1.25rem',
    letterSpacing: '-0.5px',
    textTransform: 'uppercase' as const,
    display: 'inline-block',
    color: '#fff',
    backgroundColor: '#242424', // Черная плашка
    border: '2px solid #fff', // Белая обводка
    padding: '2px 10px',
    borderRadius: '4px',
  };

  return (
    <div style={{ backgroundColor: '#242424', paddingTop: '40px', paddingBottom: '40px' }}>
      <Container size="xl">
        <Group justify="space-between" mb="xl">
          
          {/* Белый стилизованный логотип */}
          <Text
            c="white"
            style={{
              fontFamily: "'Nautilus', cursive",
              fontSize: rem(24),
              lineHeight: 1,
            }}
          >
            Stroy Family
          </Text>

          <Group gap="lg">
            <Anchor 
              href="#" 
              onClick={handleDisabledClick} 
              c="white" // Белый цвет
              size="sm" 
              style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Политика конфиденциальности
            </Anchor>
            <Anchor 
              href="#" 
              onClick={handleDisabledClick} 
              c="white" // Белый цвет
              size="sm" 
              style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Договор оферты
            </Anchor>
          </Group>
        </Group>

        {/* Белая разделительная полоса */}
        <Divider mb="xl" style={{ borderColor: '#fff', opacity: 0.3 }} />
        
        {/* Белый текст копирайта */}
        <Text c="white" size="sm" ta="center">
          © {new Date().getFullYear()} Stroy Family. Дизайнерский ремонт квартир под ключ.
        </Text>
      </Container>
    </div>
  );
}