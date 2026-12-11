import { Scene } from '@gfazioli/mantine-scene';
import { IconMapPin } from '@tabler/icons-react';
import {
  Container,
  Grid,
  Title,
  Text,
  Button,
  Box,
  Image,
  ThemeIcon,
  Paper,
  Group,
  rem,
} from '@mantine/core';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps'; // <--- Импорт ScrollReveal

const locationPins = [
  { top: '20%', left: '30%' },
  { top: '25%', left: '60%' },
  { top: '15%', left: '45%' },
  { top: '40%', left: '20%' },
  { top: '45%', left: '70%' },
  { top: '35%', left: '50%' },
  { top: '60%', left: '35%' },
  { top: '65%', left: '65%' },
  { top: '55%', left: '15%' },
  { top: '75%', left: '45%' },
  { top: '80%', left: '25%' },
  { top: '70%', left: '80%' },
  { top: '30%', left: '85%' },
  { top: '50%', left: '40%' },
  { top: '85%', left: '60%' },
  { top: '10%', left: '75%' },
  { top: '60%', left: '90%' },
  { top: '45%', left: '5%' },
];

export function VideoSection() {
  return (
    <Box
      pt={{ base: 100, md: 80 }}
      pb={{ base: 80, md: 120 }}
      style={{
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#e3d8d8',
        border: 'none',
      }}
    >
      <Container size="xl" style={{ position: 'relative', zIndex: 1, maxWidth: rem(1200) }}>
        <Grid align="center">
          {/* ЛЕВАЯ КОЛОНКА — ТЕКСТ + ВИДЕО */}
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 1, md: 1 }}>
            <Box style={{ display: 'flex', flexDirection: 'column', gap: rem(24) }}>
              {/* Текст над видео с задержкой 0.1 */}
              <ScrollReveal delay={0.1}>
                <Box>
                  <Text
                    fz="sm"
                    tt="uppercase"
                    style={{ letterSpacing: '0.2em' }}
                    c="#242424"
                    mb="xs"
                  >
                    Наш подход
                  </Text>
                  <Title
                    order={2}
                    fz={{ base: rem(32), lg: rem(42) }}
                    lh={1.2}
                    fw={700}
                    c="#242424"
                    mb="md"
                  >
                    Ремонт, который можно увидеть в деталях
                  </Title>
                  <Text fz="lg" lh={1.6} c="#242424" mb="xl">
                    Посмотрите короткое видео о том, как мы работаем, и узнайте, почему нам доверяют
                    самые сложные проекты в Сочи.
                  </Text>
                </Box>
              </ScrollReveal>

              {/* Блок с видео с задержкой 0.2 */}
              <ScrollReveal delay={0.2}>
                <Box style={{ position: 'relative', width: '100%', maxWidth: 400 }}>
                  <div
                    style={{
                      position: 'relative',
                      paddingTop: '140%',
                      width: '100%',
                      borderRadius: '80px 16px 80px 16px', // Вырез как у картинки в Hero
                      overflow: 'hidden',
                      boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
                      border: '4px solid #fff', // Белая рамка
                    }}
                  >
                    <iframe
                      src="https://kinescope.io/embed/sHfx4jizqoH7twspXMMULu?autoplay=1&muted=1"
                      allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;"
                      frameBorder="0"
                      allowFullScreen
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        top: 0,
                        left: 0,
                      }}
                    />
                  </div>
                </Box>
              </ScrollReveal>

              {/* Кнопка под видео с задержкой 0.3 */}
              <ScrollReveal delay={0.3}>
                <Box>
                  <Button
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
                        position: 'relative',
                        transition: 'background-color 200ms ease',
                        '&:hover': { backgroundColor: '#2A281E' },
                      },
                    }}
                  >
                    Рассчитать стоимость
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
                      {/* Иконка стрелки */}
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#242424"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Box>
                  </Button>
                  <Text size="sm" c="#242424" mt="xs" opacity={0.7} pl="xs">
                    за 60 секунд
                  </Text>
                </Box>
              </ScrollReveal>
            </Box>
          </Grid.Col>

          {/* ПРАВАЯ КОЛОНКА — КАРТА */}
          <Grid.Col
            span={{ base: 12, md: 6 }}
            order={{ base: 2, md: 2 }}
            pt={{ base: 80, md: 260 }}
          >
            {/* Карта обернута в ScrollReveal с задержкой 0.2 (появляется вместе с видео) */}
            <ScrollReveal delay={0.2}>
              <Box style={{ position: 'relative', textAlign: 'center', mt: { base: 'xl', md: 0 } }}>
                <Box style={{ position: 'relative', maxWidth: 450, margin: '0 auto' }}>
                  <iframe
                    src="https://yandex.ru/map-widget/v1/?um=constructor%3Abb2d24f17613f855089c98d6f62d05f8dc80528a84c93f87634db02d7e61282a&amp;source=constructor&z=13"
                    title="Яндекс карты"
                    style={{
                      borderRadius: '100%',
                      border: '4px solid #fff',
                      width: '400px',
                      height: '400px',
                      boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  />

                  {/* Текст под картой */}
                  <Box ta="center" mt="xl">
                    <Title
                      order={2}
                      fz={{ base: rem(21), md: rem(24) }}
                      style={{ lineHeight: 1.3, color: '#242424' }}
                    >
                      Сочи, Виноградный переулок 5
                    </Title>
                    <Text size="md" c="#242424" mt="xs" fw={500} opacity={0.7}>
                      Яндекс карты
                    </Text>
                  </Box>
                </Box>
              </Box>
            </ScrollReveal>
          </Grid.Col>
        </Grid>
      </Container>

      {/* CSS для анимации парения (если его нет в глобальном файле) */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </Box>
  );
}
