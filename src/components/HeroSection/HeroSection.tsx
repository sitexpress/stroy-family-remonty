import React from 'react'
import {
  Container,
  Group,
  Stack,
  Title,
  Text,
  Paper,
  SimpleGrid,
  ThemeIcon,
  Box,
  rem,
  Button,
  Flex,
} from '@mantine/core'
import { Scene } from '@gfazioli/mantine-scene'
import { IconArrowRight } from '@tabler/icons-react'

const HeroSection = () => {
  return (
    <Box
      pt={{ base: 100, md: 10 }}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#e3d8d8',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* CSS для анимации парения */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>

      {/* Слой с анимированным фоном */}
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        <Scene>
          {/* Ускорили вращение: было 50, стало 15 */}
          <Scene.Gradient
            type="radial"
            from="#fff"
            fromOpacity={0.5}
            to="transparent"
            animate
            animationType="rotate"
            duration={15} 
          />
          {/* Свечение теперь двигается быстрее (animationDuration) и имеет больший размер */}
          <Scene.Glow
            color="#ff8066"
            size={650} // Увеличили размер для большего размаха
            blur={20}  // Чуть больше размытия
            opacity={0.6} // Немного ярче
            top="30%"
            left="40%"
            animate
            animationType="pulse"
          />
          {/* <Scene.Noise opacity={0.8} /> */}
          {/* <Scene.DotGrid color="gray" opacity={0.3} spacing={24} /> */}
          {/* <Scene.StarField count={{ base: 50, md: 100 }} twinkle /> */}
        </Scene>
      </Box>

      

      {/* Основной контент */}
      <Box
        component="main"
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
        py={{ base: 'xl', lg: 0 }}
      >
        <Container size="xl" w="90%" style={{ maxWidth: rem(1200) }}>
          <SimpleGrid cols={{ base: 1, lg: 2 }} spacing={{ base: 'xl', lg: 64 }}>
            {/* ЛЕВАЯ ЧАСТЬ — ТЕКСТ */}
            <Stack gap="lg" maw={rem(560)} justify="center">
              <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424">
                Премиальный ремонт и отделка
              </Text>

              <Title
                order={1}
                fz={{ base: rem(36), lg: rem(48), xl: rem(56) }}
                lh={1.1}
                fw={700}
                c="#242424"
              >
                Пространства, в которые хочется возвращаться
              </Title>

              <Text fz="lg" lh={1.6} c="#242424">
                Комплексный ремонт квартир, домов и коммерческих помещений в Сочи — под ключ, с
                гарантией и точно в срок.
              </Text>

              {/* ===== БЛОК С КНОПКАМИ ===== */}
              <Group mt="md" gap="md" wrap="wrap" visibleFrom="md">
                {/* Основная кнопка со встроенной круглой стрелкой */}
                <Button
                  radius="xl"
                  size="lg"
                  styles={{
                    root: {
                      backgroundColor: '#242424', // Темный оливково-коричневый из скрина
                      color: '#fff',
                      fontWeight: 500,
                      fontSize: rem(14),
                      paddingLeft: rem(28),
                      paddingRight: rem(56), // Место под круг со стрелкой
                      height: rem(52),
                      position: 'relative',
                      transition: 'background-color 200ms ease',
                      '&:hover': {
                        backgroundColor: '#2A281E',
                      },
                    },
                  }}
                >
                  Рассчитать стоимость
                  {/* Круглая стрелка */}
                  <Box
                    style={{
                      position: 'absolute',
                      right: rem(6),
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: rem(40),
                      height: rem(40),
                      borderRadius: '50%',
                      backgroundColor: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IconArrowRight size={18} color="#3B382B" stroke={2} />
                  </Box>
                </Button>

                {/* Вторичная кнопка */}
                <Button
                  radius="xl"
                  size="lg"
                  variant="outline"
                  styles={{
                    root: {
                      backgroundColor: 'transparent',
                      color: '#3B382B',
                      border: '1px solid rgba(59, 56, 43, 0.2)',
                      fontWeight: 500,
                      fontSize: rem(14),
                      paddingInline: rem(28),
                      height: rem(52),
                      transition: 'all 200ms ease',
                      '&:hover': {
                        backgroundColor: 'rgba(59, 56, 43, 0.05)',
                        borderColor: 'rgba(59, 56, 43, 0.4)',
                      },
                    },
                  }}
                >
                  Смотреть проекты
                </Button>
              </Group>

              {/* Бейджи преимуществ */}
              <Group gap="lg" mt="sm" wrap="wrap" visibleFrom="md">
                <Group gap="xs" align="center">
                  <ThemeIcon radius="xl" variant="light" color="gray">
                    <Text fz="sm" fw={700}>
                      10
                    </Text>
                  </ThemeIcon>
                  <Text fz="sm" c="#242424">
                    Опыт более 10 лет
                  </Text>
                </Group>

                <Group gap="xs" align="center">
                  <ThemeIcon radius="xl" variant="light" color="gray">
                    <Text fz="sm" fw={700}>
                      ₽
                    </Text>
                  </ThemeIcon>
                  <Text fz="sm" c="#242424">
                    Фиксированная смета
                  </Text>
                </Group>

                <Group gap="xs" align="center">
                  <ThemeIcon radius="xl" variant="light" color="gray">
                    <Text fz="sm" fw={700}>
                      ✓
                    </Text>
                  </ThemeIcon>
                  <Text fz="sm" c="#242424">
                    Гарантия 2 года
                  </Text>
                </Group>
              </Group>
            </Stack>

            {/* ПРАВАЯ ЧАСТЬ — ИЗОБРАЖЕНИЕ С ВЫРЕЗОМ И КАРТОЧКАМИ */}
            <Box
              style={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: rem(550),
              }}
            >
              {/* Декоративная пунктирная дуга на фоне */}
              <Box
                style={{
                  position: 'absolute',
                  top: rem(-20),
                  right: rem(-20),
                  width: rem(300),
                  height: rem(300),
                  backgroundImage: 'radial-gradient(circle, #242424 2px, transparent 2px)',
                  backgroundSize: '20px 20px',
                  opacity: 0.5,
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />

              {/* Обертка для картинки и карточек */}
              <Box style={{ position: 'relative', width: '100%', maxWidth: rem(600) }}>
                {/* КАРТИНКА С ВЫРЕЗОМ */}
                <Box
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: rem(500),
                    borderRadius: '120px 24px 120px 24px',
                    overflow: 'hidden',
                    boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
                    zIndex: 1,
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
                    alt="Ремонт премиум класса"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </Box>

                {/* КАРТОЧКИ (Наложены поверх картинки) */}
                <Stack
                  gap="md"
                  style={{
                    position: 'absolute',
                    bottom: rem(-20),
                    left: rem(-40),
                    zIndex: 2,
                    width: rem(300),
                    pointerEvents: 'none', // Чтобы контейнер не перекрывал клики
                  }}
                >
                  {/* Карточка 1 — Гарантия */}
                  <Paper
                    shadow="lg"
                    radius="lg"
                    p="xs"
                    ml="md"
                    withBorder
                    style={{
                      animation: 'float 3s ease-in-out infinite', // Медленное парение
                      pointerEvents: 'auto', // Возвращаем кликабельность самой карточке
                    }}
                  >
                    <Group align="flex-start" gap="sm" wrap="nowrap">
                      <ThemeIcon
                        radius="xl"
                        variant="light"
                        color="green"
                        style={{ flexShrink: 0 }}
                      >
                        <Text fw={700}>✓</Text>
                      </ThemeIcon>
                      <Stack gap={4}>
                        <Text fz="md" fw={700}>
                          Гарантия 2 года
                        </Text>
                        <Text fz="xs" c="dimmed">
                          на все виды работ
                        </Text>
                      </Stack>
                    </Group>
                  </Paper>

                  {/* Карточка 2 — Опыт */}
                  <Paper
                    shadow="lg"
                    radius="lg"
                    p="xs"
                    ml="md"
                    withBorder
                    style={{
                      animation: 'float 3s ease-in-out infinite', // Другая скорость
                      animationDelay: '0.5s', // Сдвиг по фазе, чтобы не двигались синхронно
                      pointerEvents: 'auto',
                    }}
                  >
                    <Group align="flex-start" gap="sm" wrap="nowrap">
                      <ThemeIcon radius="xl" variant="light" color="blue" style={{ flexShrink: 0 }}>
                        <Text fw={700}>10</Text>
                      </ThemeIcon>
                      <Stack gap={4}>
                        <Text fz="md" fw={700}>
                          Более 10 лет
                        </Text>
                        <Text fz="xs" c="dimmed">
                          опыта в премиум-сегменте
                        </Text>
                      </Stack>
                    </Group>
                  </Paper>
                </Stack>
              </Box>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* Нижняя полоса (мобильная версия) */}
      <Box hiddenFrom="md" px="md" pb="lg" style={{ position: 'relative', zIndex: 1 }}>
        <Flex direction="column">
          {/* ===== БЛОК С КНОПКАМИ ===== */}
          <Group mt="md" gap="sm" wrap="wrap" justify="flex">
            {/* Основная кнопка со встроенной круглой стрелкой */}
            <Button
              w="100%"
              radius="lg"
              size="md"
              styles={{
                root: {
                  backgroundColor: '#242424', // Темный оливково-коричневый из скрина
                  color: '#fff',
                  fontWeight: 500,
                  fontSize: rem(14),
                  paddingLeft: rem(28),
                  paddingRight: rem(56), // Место под круг со стрелкой
                  height: rem(52),
                  position: 'relative',
                  transition: 'background-color 200ms ease',
                  '&:hover': {
                    backgroundColor: '#2A281E',
                  },
                },
              }}
            >
              Рассчитать стоимость
              {/* Круглая стрелка */}
              <Box
                style={{
                  position: 'absolute',
                  right: rem(6),
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: rem(36),
                  height: rem(36),
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <IconArrowRight size={18} color="#3B382B" stroke={2} />
              </Box>
            </Button>

            {/* Вторичная кнопка */}
            <Button
              w="100%"
              radius="lg"
              size="md"
              variant="outline"
              styles={{
                root: {
                  backgroundColor: 'transparent',
                  color: '#3B382B',
                  border: '1px solid rgba(59, 56, 43, 0.2)',
                  fontWeight: 500,
                  fontSize: rem(14),
                  paddingInline: rem(28),
                  height: rem(52),
                  transition: 'all 200ms ease',
                  '&:hover': {
                    backgroundColor: 'rgba(59, 56, 43, 0.05)',
                    borderColor: 'rgba(59, 56, 43, 0.4)',
                  },
                },
              }}
            >
              Смотреть проекты
            </Button>
          </Group>

          {/* Бейджи преимуществ */}
          <Group gap="lg" mt="lg" wrap="wrap" justify="flex">
            <Group gap="xs" align="center">
              <ThemeIcon radius="xl" variant="light" color="gray">
                <Text fz="sm" fw={700}>
                  10
                </Text>
              </ThemeIcon>
              <Text fz="sm" c="#242424">
                Опыт более 10 лет
              </Text>
            </Group>

            <Group gap="xs" align="center">
              <ThemeIcon radius="xl" variant="light" color="gray">
                <Text fz="sm" fw={700}>
                  ₽
                </Text>
              </ThemeIcon>
              <Text fz="sm" c="#242424">
                Фиксированная смета
              </Text>
            </Group>

            <Group gap="xs" align="center">
              <ThemeIcon radius="xl" variant="light" color="gray">
                <Text fz="sm" fw={700}>
                  ✓
                </Text>
              </ThemeIcon>
              <Text fz="sm" c="#242424">
                Гарантия 2 года
              </Text>
            </Group>
          </Group>
        </Flex>
      </Box>
    </Box>
  )
}

export default HeroSection
