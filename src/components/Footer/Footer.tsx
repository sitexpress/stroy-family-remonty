import { IconBrandTelegram, IconBrandWhatsapp } from '@tabler/icons-react';
import { Container, Group, Anchor, Text, Divider, rem, SimpleGrid, Box } from '@mantine/core';

export function Footer() {
  const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  // Хелпер для смены цвета ссылок при наведении
  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.color = '#c34a36';
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.color = '#fff';
  };

  // Общий стиль для ссылок в колонках
  const linkStyle = {
    color: '#fff',
    fontSize: rem(14),
    cursor: 'not-allowed',
    transition: 'color 0.2s',
    display: 'block',
    marginBottom: rem(12),
    textDecoration: 'none',
  };

  return (
    <Box style={{ backgroundColor: '#242424', paddingTop: '60px', paddingBottom: '40px' }}>
      <Container size="xl" style={{ maxWidth: rem(1200) }}>
        {/* Верхняя часть: Логотип и Колонки */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl" mb="xl">
          {/* Логотип */}
          <Box>
            <Text
              c="white"
              style={{
                fontFamily: "'Nautilus', cursive",
                fontSize: rem(28),
                lineHeight: 1,
                marginBottom: rem(8),
              }}
            >
              Stroy Family
            </Text>
            <Text
              c="rgba(255,255,255,0.6)"
              size="xs"
              tt="uppercase"
              style={{ letterSpacing: '0.1em' }}
            >
              Ремонт и отделка
            </Text>
          </Box>

          {/* Колонка 1: Навигация */}
          <Box>
            <Text
              c="white"
              fw={600}
              mb="md"
              size="sm"
              tt="uppercase"
              style={{ letterSpacing: '0.05em' }}
            >
              Навигация
            </Text>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              О нас
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Услуги
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Проекты
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Как мы работаем
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Бюджеты
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Контакты
            </Anchor>
          </Box>

          {/* Колонка 2: Услуги */}
          <Box>
            <Text
              c="white"
              fw={600}
              mb="md"
              size="sm"
              tt="uppercase"
              style={{ letterSpacing: '0.05em' }}
            >
              Услуги
            </Text>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Квартиры под ключ
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Дизайн-проект
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Дома и виллы
            </Anchor>
          </Box>

          {/* Колонка 3: Юридическая информация */}
          <Box>
            <Text c="rgba(255,255,255,0.6)" size="sm" mb="xs">
              © {new Date().getFullYear()} Stroy Family
            </Text>
            <Text c="rgba(255,255,255,0.6)" size="xs" mb="xs">
              Все права защищены
            </Text>
            <Text c="rgba(255,255,255,0.6)" size="xs" mb="xs">
              ОГРНИП 318237500069494
            </Text>
            <Text c="rgba(255,255,255,0.6)" size="xs" mb="xs">
              ИНН 524900029091
            </Text>
            <Text c="rgba(255,255,255,0.6)" size="xs" mt="md">
              Адрес: г. Сочи, Курортный проспект д.108/6
            </Text>
          </Box>
        </SimpleGrid>

        {/* Нижняя часть: Договор и политика */}
        <Divider mb="lg" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        <Group justify="space-between" align="center">
          <Group gap="md">
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              c="rgba(255,255,255,0.6)"
              size="xs"
              style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Политика конфиденциальности
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              c="rgba(255,255,255,0.6)"
              size="xs"
              style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Договор оферты
            </Anchor>
          </Group>

          {/* Соцсети (опционально) */}
          <Group gap="sm">
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              c="rgba(255,255,255,0.6)"
              style={{ transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <IconBrandTelegram size={20} />
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              c="rgba(255,255,255,0.6)"
              style={{ transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <IconBrandWhatsapp size={20} />
            </Anchor>
          </Group>
        </Group>
      </Container>
    </Box>
  );
}
