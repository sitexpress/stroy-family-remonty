import { useState, useRef } from 'react';
import { Scene } from '@gfazioli/mantine-scene';
import { Container, Title, Text, Button, Box, Group, rem } from '@mantine/core';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps';

const finishClasses = [
  {
    id: 'comfort',
    label: 'Комфорт',
    price: '40 000 — 45 000 ₽/м²',
    desc: 'Качественные материалы и аккуратные решения — надёжный ремонт для жизни и сдачи в аренду.',
    imgBefore: '/images/before-after/comfort-before.jpg',
    imgAfter: '/images/before-after/comfort-after.jpg',
  },
  {
    id: 'business',
    label: 'Комфорт+',
    price: '45 000 — 65 000 ₽/м²',
    desc: 'Премиальные материалы и продуманный дизайн — сбалансированное решение для семейной квартиры или дома.',
    imgBefore: '/images/before-after/business-before.jpg',
    imgAfter: '/images/before-after/comfort-after.jpg',
  },
  {
    id: 'premium',
    label: 'Премиум',
    price: '60 000 — 80 000 ₽/м²',
    desc: 'Индивидуальные решения и безупречное качество — авторский надзор, эксклюзивные материалы, идеальная геометрия.',
    imgBefore: '/images/before-after/premium-before.jpg',
    imgAfter: '/images/before-after/comfort-after.jpg',
  },
];

export function BeforeAfterSection() {
  const [activeClass, setActiveClass] = useState(finishClasses[0]);
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percent = (x / rect.width) * 100;

    if (percent < 0) {
      percent = 0;
    }
    if (percent > 100) {
      percent = 100;
    }
    setSliderPos(percent);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  // Сброс позиции при смене тарифа
  const handleClassChange = (cls: any) => {
    setActiveClass(cls);
    setSliderPos(50);
  };

  return (
    <Box
      py={{ base: 60, md: 100 }}
      style={{ backgroundColor: '#e3d8d8', overflow: 'hidden', position: 'relative' }}
    >
      <Box style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Scene>
          {/* <Scene.Gradient
            type="radial"
            from="#fff"
            fromOpacity={0.5}
            to="transparent"
            animate
            animationType="rotate"
            duration={15}
          /> */}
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
      <Container size="xl" style={{ maxWidth: rem(1200) }}>
        <ScrollReveal delay={0.1}>
          <Group justify="space-between" align="flex-end" wrap="wrap">
            <Box>
              <Container size="xl" style={{ maxWidth: rem(1200) }}>
                {/* Оборачиваем заголовок и текст в ScrollReveal */}
                <ScrollReveal delay={0.1}>
                  <Box mb={{ base: 40, md: 60 }} maw={rem(600)}>
                    {/* 1. Надзаголовок с разрядкой */}
                    <Text
                      fz="sm"
                      tt="uppercase"
                      style={{ letterSpacing: '0.2em' }}
                      c="#242424"
                      mb="xs"
                    >
                      Выберите уровень комфорта
                    </Text>

                    {/* 2. Основной заголовок: очень жирный, без черточек */}
                    <Title
                      order={2}
                      fz={{ base: rem(32), lg: rem(42) }}
                      lh={1.2}
                      fw={700}
                      c="#242424"
                      mb="md"
                      style={{ fontFamily: "'Nautilus', cursive" }}
                    >
                      Классы отделки
                    </Title>

                    {/* 3. Описание */}
                    <Text fz="lg" lh={1.6} c="#242424">
                      От бюджетного до премиального: подберём класс отделки под ваш бюджет и задачи
                      - от практичных решений до материалов и инженерии европейского уровня.
                    </Text>
                  </Box>
                </ScrollReveal>
              </Container>
            </Box>
          </Group>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <Group gap="md" mb="xl">
            {finishClasses.map((cls) => (
              <Button
                key={cls.id}
                radius="xl"
                size="md"
                variant={activeClass.id === cls.id ? 'filled' : 'default'}
                onClick={() => handleClassChange(cls)}
                styles={{
                  root: {
                    backgroundColor: activeClass.id === cls.id ? '#242424' : 'transparent',
                    color: activeClass.id === cls.id ? '#fff' : '#242424',
                    border: activeClass.id === cls.id ? 'none' : '1px solid rgba(36,36,36,0.2)',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor:
                        activeClass.id === cls.id ? '#242424' : 'rgba(36,36,36,0.05)',
                    },
                  },
                }}
              >
                {cls.label}
              </Button>
            ))}
          </Group>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <Box
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            style={{
              position: 'relative',
              width: '100%',
              height: 'clamp(300px, 50vw, 600px)',
              borderRadius: '16px',
              overflow: 'hidden',
              cursor: 'ew-resize',
              boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
              userSelect: 'none',
            }}
          >
            {/* ФОНОВАЯ КАРТИНКА "ДО" */}
            <img
              key={`before-${activeClass.id}`} // Важно: key заставляет React пересоздать элемент при смене картинки
              src={activeClass.imgAfter}
              alt="До ремонта"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                pointerEvents: 'none',
                filter: 'grayscale(40%) brightness(0.8)',
              }}
            />

            {/* ОБРЕЗАЕМАЯ КАРТИНКА "ПОСЛЕ" */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                // Используем clip-path для обрезки. Это работает плавнее и надежнее, чем width%.
                clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
                borderRight: '3px solid #fff', // Если нужно, чтобы белая линия шла вместе со шторкой
                zIndex: 2,
              }}
            >
              <img
                key={`after-${activeClass.id}`} // Важно: key заставляет React пересоздать элемент
                src={activeClass.imgBefore}
                alt="После ремонта"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%', // Просто 100%, так как родитель теперь полноразмерный
                  height: '100%',
                  objectFit: 'cover',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* ПОЛЗУНОК */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: `${sliderPos}%`,
                transform: 'translate(-50%, -50%)',
                width: '48px',
                height: '48px',
                backgroundColor: '#fff',
                borderRadius: '50%',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
                zIndex: 10,
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 38 24"
                fill="none"
                stroke="#242424"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
                <path d="M9 18l6-6-6-6" style={{ transform: 'translateX(16px)' }} />
              </svg>
            </div>

            {/* ПЛАШКИ ДО / ПОСЛЕ */}
            <div
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                backgroundColor: 'rgba(36, 36, 36, 0.8)',
                color: '#fff',
                padding: '6px 12px',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                backdropFilter: 'blur(4px)',
                zIndex: 3,
              }}
            >
              ДО - {activeClass.label.toUpperCase()}
            </div>
            <div
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                backgroundColor: 'rgba(36, 36, 36, 0.8)',
                color: '#fff',
                padding: '6px 12px',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                backdropFilter: 'blur(4px)',
                zIndex: 3,
              }}
            >
              ПОСЛЕ - {activeClass.label.toUpperCase()}
            </div>
          </Box>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <Box
            mt="lg"
            p="lg"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.4)',
              borderRadius: '16px',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.5)',
            }}
          >
            <Group justify="space-between" align="flex-end" wrap="wrap">
              <Box style={{ maxWidth: '60%' }}>
                <Title order={4} c="#242424" mb="xs">
                  {activeClass.label}
                </Title>
                <Text size="md" c="#242424">
                  {activeClass.desc}
                </Text>
              </Box>
              <Box ta="right">
                <Text
                  size="sm"
                  c="dimmed"
                  fw={600}
                  style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  mb="xs"
                >
                  Вилка цены
                </Text>
                <Text fz={rem(24)} fw={700} c="#242424">
                  {activeClass.price}
                </Text>
              </Box>
            </Group>
          </Box>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
