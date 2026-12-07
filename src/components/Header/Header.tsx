import React, { useState } from 'react'
import {
  Box,
  Group,
  Text,
  Button,
  UnstyledButton,
  rem,
  Container,
  Drawer,
  Stack,
  Divider,
  Burger,
  ActionIcon,
} from '@mantine/core'
import { IconChevronRight } from '@tabler/icons-react'

const NAV_LINKS = [
  'О нас',
  'Услуги',
  'Цены',
  'Проекты',
  'Кейсы',
  'Стили',
  'Отзывы',
  'Блог',
  'Контакты',
]

const Header = () => {
  const [hovered, setHovered] = useState<string | null>(null)
  const [opened, setOpened] = useState(false) // Состояние для мобильного меню

  return (
    <>
      <Box
        component="header"
        style={{
          position: 'fixed',
          top: rem(24),
          left: 0,
          right: 0,
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          paddingInline: rem(16),
          pointerEvents: 'none',
        }}
      >
        <Container
          size="xl"
          style={{
            pointerEvents: 'auto',
            maxWidth: rem(1280),
            width: '100%',
            backgroundColor: '#242424',
            borderRadius: rem(24),
            paddingBlock: rem(12),
            paddingInline: rem(20),
            boxShadow:
              '0 10px 30px -10px rgba(80, 60, 30, 0.12), 0 4px 12px -4px rgba(80, 60, 30, 0.06)',
            border: '1px solid rgba(201, 169, 106, 0.12)',
          }}
        >
          <Group justify="space-between" align="center" wrap="nowrap" gap="md">
            {/* Левая часть — логотип */}
            <Group gap={12} wrap="nowrap" align="center">
              <Text
                c="white"
                style={{
                  fontFamily: "'Nautilus', cursive", // Убедитесь, что шрифт подключен
                  fontSize: rem(28),
                  lineHeight: 1,
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                Строй Family
              </Text>
            </Group>

            {/* Центральная навигация (Десктоп) */}
            <Group gap={rem(22)} wrap="nowrap" visibleFrom="lg">
              {NAV_LINKS.map((link) => (
                <UnstyledButton
                  key={link}
                  onMouseEnter={() => setHovered(link)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    position: 'relative',
                    transition: 'color 500ms ease',
                    color: hovered === link ? '#ff8066' : '#fff',
                    paddingBottom: rem(2),
                    cursor: 'pointer',
                  }}
                >
                  <Text fz={rem(14)} fw={500} inherit>
                    {link}
                  </Text>

                  {/* Подчёркивание: растёт слева направо */}
                  <Box
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      height: rem(2),
                      width: '100%',
                      backgroundColor: hovered === link ? '#ff8066' : 'transparent',
                      transform: hovered === link ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left center',
                      transition: 'transform 250ms ease, background-color 200ms ease',
                    }}
                  />
                </UnstyledButton>
              ))}
            </Group>

            {/* Правая часть — кнопка (Десктоп) и Бургер (Мобилка) */}
            <Group gap="md">
              <Button
                visibleFrom="sm"
                radius="xl"
                size="md"
                styles={{
                  root: {
                    background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
                    color: '#3D3528',
                    border: '1px solid rgba(201, 169, 106, 0.25)',
                    boxShadow:
                      '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
                    fontWeight: 600,
                    fontSize: rem(13),
                    letterSpacing: '0.02em',
                    paddingInline: rem(24),
                    transition: 'all 250ms ease',
                    cursor: 'pointer',
                  },
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    '0 6px 16px rgba(80, 60, 30, 0.12), inset 0 1px 0 rgba(255,255,255,0.9)'
                  e.currentTarget.style.transform = 'translateY(-1px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Оставить заявку
              </Button>

              {/* Бургер для мобильных */}
              <Burger
                opened={opened}
                onClick={() => setOpened(true)}
                hiddenFrom="lg"
                color="white"
                size="md"
                aria-label="Открыть меню"
              />
            </Group>
          </Group>
        </Container>
      </Box>

      {/* Выезжающее меню для мобильных */}
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        position="right"
        size="100%"
        hiddenFrom="lg"
        padding="xl"
     
        styles={{
          root: { zIndex: 2000 },
          header: { display: 'none' }, // Прячем стандартный заголовок Drawer
          body: { backgroundColor: '#1A1A1A', padding: 0, display: 'flex', flexDirection: 'column' },
          content: { backgroundColor: '#1A1A1A' },
          overlay: { backgroundColor: 'rgba(0,0,0,0.5)' },
        }}
         zIndex={2000}
      >
        {/* Шапка самого меню (Логотип + Крестик) */}
        <Group justify="space-between" p="xl" align="center">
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
          <ActionIcon onClick={() => setOpened(false)} variant="transparent" color="white" size="lg">
            {/* Иконка крестика (можно заменить на свою) */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </ActionIcon>
        </Group>

        {/* Список ссылок */}
        <Stack gap={0} px="xl" style={{ flex: 1, overflowY: 'auto' }}>
          {NAV_LINKS.map((link) => (
            <Box key={link} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <UnstyledButton
                onClick={() => setOpened(false)}
                style={{
                  width: '100%',
                  padding: `${rem(16)} 0`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Text c="white" fz="lg" fw={500} style={{ letterSpacing: '0.02em' }}>
                  {link}
                </Text>
                <IconChevronRight size={20} color="rgba(255,255,255,0.5)" stroke={1.5} />
              </UnstyledButton>
            </Box>
          ))}
        </Stack>

        {/* Футер меню (Кнопка) */}
        <Box p="xl" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Button
            fullWidth
            radius="xl"
            size="lg"
            styles={{
              root: {
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
                color: '#3D3528',
                fontWeight: 600,
                fontSize: rem(15),
              },
            }}
          >
            Оставить заявку
          </Button>
        </Box>
      </Drawer>
    </>
  )
}

export default Header