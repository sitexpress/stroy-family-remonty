import React, { useRef, useEffect, useState } from 'react';
import { Scene } from '@gfazioli/mantine-scene';
import { IconArrowRight } from '@tabler/icons-react';
import type { EmblaCarouselType } from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import { Link } from 'react-router-dom';
import { Carousel } from '@mantine/carousel';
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
  List,
} from '@mantine/core';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps';

const HeroSection = () => {
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);

  const autoplay = useRef(
    Autoplay({
      delay: 8000,
      stopOnInteraction: false,
      playOnInit: false,
    })
  );

  useEffect(() => {
    if (!embla) {
      return;
    }
    const timer = setTimeout(() => {
      embla.plugins().autoplay?.play();
    }, 500);
    return () => clearTimeout(timer);
  }, [embla]);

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
      <Box style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Scene>
          <Scene.Gradient
            type="radial"
            from="#fff"
            fromOpacity={0.5}
            to="transparent"
            animate
            animationType="rotate"
            duration={15}
          />
          <Scene.Glow
            color="#ff8066"
            size={650}
            blur={20}
            opacity={0.6}
            top="30%"
            left="40%"
            animate
            animationType="pulse"
          />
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
        <Container size="xl" w="90%" style={{ maxWidth: rem(1200) }} pt={{ base: 0, md: 100 }}>
          <SimpleGrid cols={{ base: 1, lg: 2 }} spacing={{ base: 'xl', lg: 64 }}>
            {/* ЛЕВАЯ ЧАСТЬ — ТЕКСТ И КАРУСЕЛЬ */}
            <Stack gap="lg" maw={rem(560)} justify="center">
              {/* Оборачиваем карусель в ScrollReveal */}
              <ScrollReveal delay={0.1}>
                <Carousel
                  withControls={false}
                  withIndicators={false}
                  plugins={[autoplay.current]}
                  draggable={false}
                  slideSize="100%"
                  // loop
                  getEmblaApi={setEmbla}
                  styles={{
                    root: { width: '100%' },
                    viewport: { overflow: 'hidden' },
                    container: { display: 'flex' },
                    slide: { flex: '0 0 100%', width: '100%', padding: 0 },
                  }}
                >
                  <Carousel.Slide>
                    <Box style={{ width: '100%', overflow: 'hidden' }}>
                      <Stack gap="lg">
                        <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424">
                          Премиальный ремонт и отделка
                        </Text>
                        <Title
                          order={1}
                          fz={{ base: rem(36), lg: rem(48), xl: rem(56) }}
                          lh={1.1}
                          fw={700}
                          c="#242424"
                          style={{ wordBreak: 'break-word', fontFamily: "'Nautilus', cursive" }}
                        >
                          Интерьеры, в которых хочется находиться.
                        </Title>
                        <Text fz="lg" lh={1.6} c="#242424">
                          {' '}
                          <Text
                            span
                            size="xl"
                            fw={900}
                            variant="gradient"
                            gradient={{ from: '#242424', to: '#242424', deg: 90 }}
                          >
                            Ремонт в Сочи
                          </Text>{' '}
                          под ключ: квартиры, дома, коммерческие помещения.
                        </Text>
                        <List spacing="md" size="md" center>
                          <List.Item>Качественный монтаж</List.Item>
                          <List.Item>Подбор материалла</List.Item>
                          <List.Item>Клининг в подарок</List.Item>
                          <List.Item>Работа по договору</List.Item>
                        </List>
                      </Stack>
                    </Box>
                  </Carousel.Slide>

                  <Carousel.Slide>
                    <Box style={{ width: '100%', overflow: 'hidden' }}>
                      <Stack gap="lg">
                        <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424">
                          Премиальные натяжные потолки
                        </Text>
                        <Title
                          order={1}
                          fz={{ base: rem(36), lg: rem(48), xl: rem(56) }}
                          lh={1.1}
                          fw={700}
                          c="#242424"
                          // style={{ wordBreak: 'break-word' }}
                          style={{
                            wordBreak: 'break-word',
                            fontFamily: "'Nautilus', cursive",
                          }}
                        >
                          Натяжные потолки, премиум класса.
                        </Title>
                        <Text fz="lg" lh={1.6} c="#242424">
                          <Text
                            span
                            size="xl"
                            fw={900}
                            variant="gradient"
                            gradient={{ from: '#242424', to: '#242424', deg: 90 }}
                          >
                            Натяжные потолки в Сочи
                          </Text>{' '}
                          под ключ: квартиры, дома, коммерческие помещения.
                        </Text>
                        <List spacing="md" size="md" center>
                          <List.Item>Качественный монтаж</List.Item>
                          <List.Item>Подбор материалла</List.Item>
                          <List.Item>Подбор освешения</List.Item>
                          <List.Item>Работа по договору</List.Item>
                        </List>
                      </Stack>
                    </Box>
                  </Carousel.Slide>

                  <Carousel.Slide>
                    <Box style={{ width: '100%', overflow: 'hidden' }}>
                      <Stack gap="lg">
                        <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424">
                          Премиальный ремонт и отделка
                        </Text>
                        <Title
                          order={1}
                          fz={{ base: rem(36), lg: rem(48), xl: rem(56) }}
                          lh={1.1}
                          fw={700}
                          c="#242424"
                          // style={{ wordBreak: 'break-word' }}
                          style={{
                            wordBreak: 'break-word',
                            fontFamily: "'Nautilus', cursive",
                          }}
                        >
                          Пространства для Вашего бизнеса.
                        </Title>
                        <Text fz="lg" lh={1.6} c="#242424">
                          {' '}
                          <Text
                            span
                            size="xl"
                            fw={900}
                            variant="gradient"
                            gradient={{ from: '#242424', to: '#242424', deg: 90 }}
                          >
                            Ремонт в Сочи
                          </Text>{' '}
                          под ключ: коммерческие помещения, бизнес пространства, коворкинги.
                        </Text>
                        <List spacing="md" size="md" center>
                          <List.Item>Качественный монтаж</List.Item>
                          <List.Item>Подбор материалла</List.Item>
                          <List.Item>Клининг в подарок</List.Item>
                          <List.Item>Работа по договору</List.Item>
                        </List>
                      </Stack>
                    </Box>
                  </Carousel.Slide>
                </Carousel>
              </ScrollReveal>

              {/* ===== БЛОК С КНОПКАМИ ===== */}
              <ScrollReveal delay={0.2}>
                <Group mt="md" gap="md" wrap="wrap" visibleFrom="md">
                  <Button
                    component={Link}
                    to="/calculator-remont"
                    radius="xl"
                    size="lg"
                    styles={{
                      root: {
                        backgroundColor: '#242424',
                        color: '#fff',
                        fontWeight: 500,
                        fontSize: rem(14),
                        paddingLeft: rem(28),
                        paddingRight: rem(56),
                        height: rem(52),
                        width: '100%',
                        position: 'relative',
                        transition: 'background-color 200ms ease',
                        '&:hover': { backgroundColor: '#2A281E' },
                      },
                    }}
                  >
                    Рассчитать стоимость ремонта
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

                  <Button
                    component={Link}
                    to="/calculator-ceiling"
                    radius="xl"
                    size="lg"
                    styles={{
                      root: {
                        backgroundColor: '#242424',
                        color: '#fff',
                        fontWeight: 500,
                        fontSize: rem(14),
                        paddingLeft: rem(28),
                        paddingRight: rem(56),
                        height: rem(52),
                        width: '100%',
                        position: 'relative',
                        transition: 'background-color 200ms ease',
                        '&:hover': { backgroundColor: '#2A281E' },
                      },
                    }}
                  >
                    Рассчитать стоимость натяжных потолков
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
                        width: '100%',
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
              </ScrollReveal>

              {/* Бейджи преимуществ */}
              <ScrollReveal delay={0.3}>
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
              </ScrollReveal>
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
              {/* Оборачиваем картинку в ScrollReveal с небольшой задержкой */}
              <ScrollReveal delay={0.2}>
                <Box style={{ position: 'relative', width: '100%', maxWidth: rem(600) }}>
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
                      src="/images/hero3.jpg"
                      alt="Ремонт премиум класса"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>

                  <Stack
                    gap="md"
                    style={{
                      position: 'absolute',
                      bottom: rem(-20),
                      left: rem(-40),
                      zIndex: 2,
                      width: rem(300),
                      pointerEvents: 'none',
                    }}
                  >
                    <Paper
                      shadow="lg"
                      radius="lg"
                      p="xs"
                      ml="md"
                      withBorder
                      style={{ animation: 'float 3s ease-in-out infinite', pointerEvents: 'auto' }}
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

                    <Paper
                      shadow="lg"
                      radius="lg"
                      p="xs"
                      ml="md"
                      withBorder
                      style={{
                        animation: 'float 3s ease-in-out infinite',
                        animationDelay: '0.5s',
                        pointerEvents: 'auto',
                      }}
                    >
                      <Group align="flex-start" gap="sm" wrap="nowrap">
                        <ThemeIcon
                          radius="xl"
                          variant="light"
                          color="blue"
                          style={{ flexShrink: 0 }}
                        >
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
              </ScrollReveal>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* Нижняя полоса (мобильная версия) */}
      <Box hiddenFrom="md" px="md" pb="lg" style={{ position: 'relative', zIndex: 1 }}>
        <Flex direction="column">
          <ScrollReveal delay={0.2}>
            <Group mt="md" gap="sm" wrap="wrap" justify="flex">
              <Button
                component={Link}
                to="/calculator-remont"
                w="100%"
                radius="lg"
                size="md"
                styles={{
                  root: {
                    backgroundColor: '#242424',
                    color: '#fff',
                    fontWeight: 500,
                    fontSize: rem(14),
                    paddingLeft: rem(28),
                    paddingRight: rem(56),
                    height: rem(52),
                    position: 'relative',
                    transition: 'background-color 200ms ease',
                    '&:hover': { backgroundColor: '#2A281E' },
                  },
                }}
              >
                Рассчитать стоимость ремонта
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

              <Button
                component={Link}
                to="/calculator-ceiling"
                w="100%"
                radius="lg"
                size="md"
                styles={{
                  root: {
                    backgroundColor: '#242424',
                    color: '#fff',
                    fontWeight: 500,
                    fontSize: rem(14),
                    paddingLeft: rem(28),
                    paddingRight: rem(56),
                    height: rem(52),
                    position: 'relative',
                    transition: 'background-color 200ms ease',
                    '&:hover': { backgroundColor: '#2A281E' },
                  },
                }}
              >
                Рассчитать стоимость натяжных потолков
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
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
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
          </ScrollReveal>
        </Flex>
      </Box>
    </Box>
  );
};

export default HeroSection;
