import { Scene } from '@gfazioli/mantine-scene'
import { Container, Grid, Title, Text, Button, Box, Image, ThemeIcon, Paper, Group, rem } from '@mantine/core'
import { IconMapPin } from '@tabler/icons-react'

const locationPins = [
  { top: '20%', left: '30%' }, { top: '25%', left: '60%' }, { top: '15%', left: '45%' },
  { top: '40%', left: '20%' }, { top: '45%', left: '70%' }, { top: '35%', left: '50%' },
  { top: '60%', left: '35%' }, { top: '65%', left: '65%' }, { top: '55%', left: '15%' },
  { top: '75%', left: '45%' }, { top: '80%', left: '25%' }, { top: '70%', left: '80%' },
  { top: '30%', left: '85%' }, { top: '50%', left: '40%' }, { top: '85%', left: '60%' },
  { top: '10%', left: '75%' }, { top: '60%', left: '90%' }, { top: '45%', left: '5%' },
]

export function VideoSection() {
  return (
    <Box
      pt={{ base: 100, md: 80 }}
      pb={{ base: 80, md: 120 }}
      style={{ overflow: 'hidden', position: 'relative', backgroundColor: '#e3d8d8', border: 'none'}}
    >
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
                {/* <Scene.Gradient
                  type="radial"
                  from="#fff"
                  fromOpacity={0.5}
                  to="transparent"
                  animate
                  // animationType="rotate"
                  duration={15} 
                /> */}
                {/* Свечение теперь двигается быстрее (animationDuration) и имеет больший размер */}
                {/* <Scene.Glow
                  color="#ff8066"
                  size={650} // Увеличили размер для большего размаха
                  blur={20}  // Чуть больше размытия
                  opacity={0.6} // Немного ярче
                  top="30%"
                  left="80%"
                  animate
                  animationType="pulse"
                /> */}
                {/* <Scene.Noise opacity={0.3} /> */}
                {/* <Scene.DotGrid color="gray" opacity={0.3} spacing={24} /> */}
                {/* <Scene.StarField count={{ base: 10000, md: 10000 }}  twinkle/> */}
              </Scene>
            </Box>
      {/* Фоновая надпись */}
      <Box visibleFrom="md">
        <Text
          style={{
            position: 'absolute', top: '40%', left: '-25%', fontSize: '16vh', fontWeight: 900,
            color: 'rgba(36, 36, 36, 0.03)', zIndex: 0, lineHeight: 1, userSelect: 'none',
            pointerEvents: 'none', rotate: '90deg', whiteSpace: 'nowrap'
          }}
        >
          StroyFamily
        </Text>
      </Box>

      <Container size="xl" style={{ position: 'relative', zIndex: 1, maxWidth: rem(1200) }}>
        <Grid align="center">
          
          {/* ЛЕВАЯ КОЛОНКА — ТЕКСТ + ВИДЕО (На мобилке первая) */}
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 1, md: 1 }}>
            <Box style={{ display: 'flex', flexDirection: 'column', gap: rem(24) }}>
              <Box>
                <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424" mb="xs">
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
                  Посмотрите короткое видео о том, как мы работаем, и узнайте, почему нам доверяют самые сложные проекты в Сочи.
                </Text>
              </Box>

              {/* Блок с видео в стиле Hero */}
              <Box style={{ position: 'relative', width: '100%', maxWidth: 400 }}>
                <div
                  style={{
                    position: 'relative', paddingTop: '140%', width: '100%',
                    borderRadius: '80px 16px 80px 16px', // Вырез как у картинки в Hero
                    overflow: 'hidden', boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
                    border: '4px solid #fff', // Белая рамка
                  }}
                >
                  <iframe
                    src="https://kinescope.io/embed/sHfx4jizqoH7twspXMMULu?autoplay=1&muted=1"
                    allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;"
                    frameBorder="0"
                    allowFullScreen
                    style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0 }}
                  />
                </div>
              </Box>

              {/* Кнопка под видео в стиле Hero */}
              <Box>
                <Button
                  radius="xl"
                  size="lg"
                  styles={{
                    root: {
                      backgroundColor: '#242424', color: '#fff', fontWeight: 500, fontSize: rem(14),
                      paddingLeft: rem(28), paddingRight: rem(56), height: rem(52), position: 'relative',
                      transition: 'background-color 200ms ease',
                      '&:hover': { backgroundColor: '#2A281E' },
                    },
                  }}
                >
                  Рассчитать стоимость
                  <Box
                    style={{
                      position: 'absolute', right: rem(6), top: '50%', transform: 'translateY(-50%)',
                      width: rem(40), height: rem(40), borderRadius: '50%', backgroundColor: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {/* Иконка стрелки */}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Box>
                </Button>
                <Text size="sm" c="#242424" mt="xs" opacity={0.7} pl="xs">
                  за 60 секунд
                </Text>
              </Box>
            </Box>
          </Grid.Col>

          {/* ПРАВАЯ КОЛОНКА — КАРТА (На мобилке вторая) */}
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 2, md: 2 }}>
            <Box style={{ position: 'relative', textAlign: 'center', mt: { base: 'xl', md: 0 } }}>
              
              <Box style={{ position: 'relative', maxWidth: 450, margin: '0 auto' }}>
                {/* Декоративная пунктирная рамка вокруг карты */}
                <Box
                  style={{
                    position: 'absolute', top: '-20px', right: '-20px', width: '100%', height: '100%',
                    backgroundImage: 'radial-gradient(circle, #242424 2px, transparent 2px)',
                    backgroundSize: '20px 20px', opacity: 0.2, zIndex: 0, pointerEvents: 'none',
                  }}
                />
                
                {/* Карта */}
                <Image
                  src="/images/map.jpg" // Замените на ваш путь
                  alt="Карта объектов"
                  style={{
                    borderRadius: '24px', border: '4px solid #fff', width: '100%',
                    boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)', position: 'relative', zIndex: 1,
                  }}
                />

                {/* Иконки */}
                {locationPins.map((pin, index) => (
                  <ThemeIcon
                    key={index}
                    radius="xl"
                    variant="filled"
                    style={{
                      position: 'absolute', top: pin.top, left: pin.left,
                      backgroundColor: '#242424', color: '#fff', // Темный цвет как в Hero
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)', border: '2px solid #fff',
                      transform: 'translate(-50%, -50%)', zIndex: 2,
                    }}
                  >
                    <IconMapPin size={14} />
                  </ThemeIcon>
                ))}

                {/* Центральный бейдж */}
                <Paper
                  style={{
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(10px)',
                    padding: '20px', borderRadius: '50%', boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    width: '140px', height: '140px', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', zIndex: 3,
                  }}
                >
                  <Text style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1, color: '#242424' }}>
                    35
                  </Text>
                  <Text fz="xs" fw={700} c="#242424" tt="uppercase" mt={4}>
                    объектов
                  </Text>
                </Paper>

                {/* Плавающие плашки (как в Hero) */}
                <Paper
                  shadow="lg" radius="lg" p="md" withBorder
                  style={{
                    position: 'absolute', bottom: '-20px', left: '-20px',
                    backgroundColor: '#fff', zIndex: 3,
                    animation: 'float 3.5s ease-in-out infinite', animationDelay: '0.5s',
                  }}
                >
                  <Group align="flex-start" gap="sm" wrap="nowrap">
                    <ThemeIcon radius="xl" variant="light" color="green">
                      <Text fw={700}>✓</Text>
                    </ThemeIcon>
                    <Box>
                      <Text fz="md" fw={700} c="#242424">Гарантия 2 года</Text>
                      <Text fz="xs" c="dimmed">на все виды работ</Text>
                    </Box>
                  </Group>
                </Paper>
              </Box>

              {/* Текст под картой */}
              <Box ta="center" mt="xl">
                <Title order={2} fz={{ base: rem(24), md: rem(32) }} style={{ fontWeight: 800, lineHeight: 1.3, color: '#242424' }}>
                  35 объектов в Сочи, Адлере
                  <br /> и Красной Поляне
                </Title>
                <Text size="md" c="#242424" mt="xs" fw={500} opacity={0.7}>
                  ремонтируем прямо сейчас
                </Text>
              </Box>
            </Box>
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
  )
}