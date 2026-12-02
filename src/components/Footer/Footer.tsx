import { Container, Group, Anchor, Text, Divider } from '@mantine/core';

export function Footer() {
  const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  // Хелпер для смены цвета ссылок при наведении
  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.color = '#c34a36';
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.color = '#868e96'; // Возврат к dimmed
  };

  return (
    <div style={{ backgroundColor: '#f8f9fa', paddingTop: '40px', paddingBottom: '40px' }}>
      <Container size="xl">
        <Group justify="space-between" mb="xl">
          {/* Логотип перекрашен в акцентный цвет */}
          <Text fw={900} size="xl" c="#ff8066">
            Stroy Family
          </Text>
          <Group gap="lg">
            <Anchor 
              href="#" 
              onClick={handleDisabledClick} 
              c="dimmed" 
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
              c="dimmed" 
              size="sm" 
              style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Договор оферты
            </Anchor>
          </Group>
        </Group>
        <Divider mb="xl" />
        <Text c="dimmed" size="sm" ta="center">
          © {new Date().getFullYear()} Stroy Family. Дизайнерский ремонт квартир под ключ.
        </Text>
      </Container>
    </div>
  );
}