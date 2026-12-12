import { IconBrandTelegram, IconBrandWhatsapp } from '@tabler/icons-react';
import {
  Container,
  Group,
  Anchor,
  Text,
  Divider,
  rem,
  SimpleGrid,
  Box,
  Image,
  Flex,
} from '@mantine/core';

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

  // Общий стиль для ссылок в колонках (увеличен отступ снизу для мобилок)
  const linkStyle = {
    color: '#fff',
    fontSize: rem(15),
    cursor: 'not-allowed',
    transition: 'color 0.2s',
    display: 'block',
    marginBottom: rem(16), // Больше отступа для тач-устройств
    textDecoration: 'none',
  };

  // Стиль для заголовков колонок
  const headingStyle = {
    color: '#fff',
    fontWeight: 600,
    fontSize: rem(13),
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    marginBottom: rem(16),
    marginTop: rem(8),
  };

  return (
    <Box style={{ backgroundColor: '#242424', paddingTop: '40px', paddingBottom: '40px' }}>
      <Container size="xl" style={{ maxWidth: rem(1200) }}>
        {/* Верхняя часть: Логотип и Колонки */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl" mb="xl">
          {/* Логотип и Бренд */}
          <Box>
            {/* Flex для выравнивания логотипа и текста в ряд на мобилке */}
            <Flex align="center" gap="md" mb="sm">
              <Image
                src="/images/logo.png"
                alt="Строй Family Logo"
                w={60} // Уменьшен размер для мобильной версии
                style={{
                  opacity: 0.9,
                  backgroundColor: 'rgba(255, 255, 255, 0.05)', // Легкая подложка
                  borderRadius: '8px',
                  padding: '4px',
                }}
              />
              <Box>
                <Text
                  c="white"
                  style={{
                    fontFamily: "'Nautilus', cursive",
                    fontSize: rem(24),
                    lineHeight: 1,
                  }}
                >
                  Строй Family
                </Text>
                <Text
                  c="rgba(255,255,255,0.6)"
                  size="xs"
                  tt="uppercase"
                  style={{ letterSpacing: '0.1em', marginTop: rem(4) }}
                >
                  Ремонт / отделка / натяжные потолки
                </Text>
              </Box>
            </Flex>

            {/* Разделитель для мобильной версии (скрыт на десктопе) */}
            <Divider hiddenFrom="md" my="xl" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          </Box>

          {/* Колонка 1: Навигация */}
          <Box>
            <Text style={headingStyle}>Навигация</Text>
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

            {/* Разделитель для мобильной версии */}
            <Divider hiddenFrom="md" my="xl" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          </Box>

          {/* Колонка 2: Услуги */}
          <Box>
            <Text style={headingStyle}>Услуги</Text>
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

            {/* Разделитель для мобильной версии */}
            <Divider hiddenFrom="md" my="xl" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          </Box>

          {/* Колонка 3: Юридическая информация */}
          <Box>
            <Text
              c="rgba(255,255,255,0.6)"
              size="sm"
              mb="xs"
              style={{ fontFamily: "'Nautilus', cursive" }}
            >
              © {new Date().getFullYear()} Строй Family
            </Text>
            <Text c="rgba(255,255,255,0.5)" size="xs" mb="xs">
              Все права защищены
            </Text>
            <Text c="rgba(255,255,255,0.5)" size="xs" mb="xs">
              ОГРНИП 318237500069494
            </Text>
            <Text c="rgba(255,255,255,0.5)" size="xs" mb="xs">
              ИНН 524900029091
            </Text>
            <Text c="rgba(255,255,255,0.5)" size="xs" mt="md">
              Адрес: г. Сочи, Курортный проспект д.108/6
            </Text>
          </Box>
        </SimpleGrid>

        {/* Нижняя часть: Договор и политика (видна только на десктопе) */}
        <Divider visibleFrom="md" mb="lg" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        <Group justify="space-between" align="center" visibleFrom="md">
          <Group gap="md">
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              c="rgba(255,255,255,0.5)"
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
              c="rgba(255,255,255,0.5)"
              size="xs"
              style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Договор оферты
            </Anchor>
          </Group>

          <Group gap="sm">
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              c="rgba(255,255,255,0.5)"
              style={{ transition: 'color 0.2s' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <IconBrandTelegram size={20} />
            </Anchor>
            <Anchor
              href="#"
              onClick={handleDisabledClick}
              c="rgba(255,255,255,0.5)"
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
