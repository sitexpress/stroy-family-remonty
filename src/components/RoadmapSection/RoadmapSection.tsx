import { useEffect, useRef, useState } from 'react';
import { Scene } from '@gfazioli/mantine-scene';
import {
  IconPhoneCall,
  IconRuler2,
  IconMessageCircle,
  IconFileCertificate,
  IconTools,
  IconSparkles,
  IconMoodSmile,
  IconCheck,
} from '@tabler/icons-react';
import { Box, Container, Group, Text, Title, ThemeIcon, rem } from '@mantine/core';

const steps = [
  {
    id: 1,
    title: 'Звонок клиента',
    icon: IconPhoneCall,
    desc: 'Обсуждаем задачу, площадь и желаемые сроки.',
  },
  { id: 2, title: 'Замер', icon: IconRuler2, desc: 'Выезжаем на объект и снимаем точные размеры.' },
  {
    id: 3,
    title: 'Обсуждение проекта',
    icon: IconMessageCircle,
    desc: 'Подбираем материалы и тип потолка.',
  },
  {
    id: 4,
    title: 'Согласование договора',
    icon: IconFileCertificate,
    desc: 'Фиксируем смету, сроки и этапы работ.',
  },
  { id: 5, title: 'Установка', icon: IconTools, desc: 'Монтируем потолок по технологии и ГОСТ.' },
  { id: 6, title: 'Уборка', icon: IconSparkles, desc: 'Выносим мусор и убираем помещение.' },
  {
    id: 7,
    title: 'Счастливые владельцы',
    icon: IconMoodSmile,
    desc: 'Сдаём объект и даём гарантию 2 года.',
  },
];

const GREEN = '46, 204, 113';
const STEP_WIDTH = 130;
const BADGE_SIZE = 56;
const LINE = 4;

export function RoadmapSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) {
        return;
      }
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      setProgress(scrollable > 0 ? scrolled / scrollable : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeStep = Math.min(steps.length - 1, Math.floor(progress * steps.length));
  const isFinished = progress >= 0.98;

  const getVisual = (index: number) => {
    const isCompleted = progress >= index / (steps.length - 1);
    const isLast = index === steps.length - 1;
    const Icon = isLast ? IconMoodSmile : isCompleted ? IconCheck : steps[index].icon;

    return {
      isCompleted,
      Icon,
      bg: isLast
        ? isCompleted
          ? `rgba(${GREEN}, 0.35)`
          : 'rgba(255,255,255,0.45)'
        : isCompleted
          ? `rgba(${GREEN}, 0.22)`
          : 'rgba(255,255,255,0.45)',
      border: isLast
        ? isCompleted
          ? `rgba(${GREEN}, 0.7)`
          : 'rgba(255,255,255,0.7)'
        : isCompleted
          ? `rgba(${GREEN}, 0.55)`
          : 'rgba(255,255,255,0.7)',
      color: isCompleted ? '#1e8f4e' : '#242424',
      stroke: isCompleted ? 2.5 : 1.5,
    };
  };

  return (
    <Box
      id="roadmap"
      ref={sectionRef}
      style={{
        position: 'relative',
        height: `${steps.length * 100}vh`,
        backgroundColor: '#e3d8d8',
      }}
    >
      <Box
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <Scene>
          {/* <Scene.Glow
            color="#ff8066"
            size={300}
            blur={20}
            opacity={0.6}
            top="20%"
            left="10%"
            animate
            animationType="pulse"
          /> */}
          {/* <Scene.Noise opacity={0.3} /> */}
          <Scene.DotGrid color="gray" opacity={0.5} spacing={24} />
        </Scene>
        <Container size="xl" style={{ width: '100%', maxWidth: rem(1200) }}>
          <Box ta="center" mb="xl">
            <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424" mb="xs">
              Как мы работаем
            </Text>
            <Title
              order={2}
              c="#242424"
              fz={{ base: rem(28), md: rem(42) }}
              fw={700}
              style={{ fontFamily: "'Nautilus', cursive" }}
            >
              Этапы установки натяжного потолка
            </Title>
          </Box>

          {/* ДЕСКТОП */}
          <Box
            visibleFrom="md"
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingInline: rem(20),
              height: rem(320),
            }}
          >
            {/* Базовая линия */}
            <Box
              style={{
                position: 'absolute',
                top: `calc(50% - ${rem(LINE / 2)})`,
                left: `calc(${rem(20)} + ${rem(STEP_WIDTH / 2)})`,
                right: `calc(${rem(20)} + ${rem(STEP_WIDTH / 2)})`,
                height: rem(LINE),
                backgroundColor: '#242424',
                opacity: 0.15,
                borderRadius: rem(99),
                zIndex: 0,
              }}
            />

            {/* Активная линия */}
            <Box
              style={{
                position: 'absolute',
                top: `calc(50% - ${rem(LINE / 2)})`,
                left: `calc(${rem(20)} + ${rem(STEP_WIDTH / 2)})`,
                width: `calc((100% - ${rem(40)} - ${rem(STEP_WIDTH)}) * ${progress})`,
                height: rem(LINE),
                borderRadius: rem(99),
                zIndex: 1,
                overflow: 'hidden',
                backgroundColor: '#242424',
                transition: 'width 0.15s linear',
                boxShadow: isFinished ? `0 0 14px rgba(${GREEN}, 0.55)` : 'none',
              }}
            >
              <Box
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `linear-gradient(90deg, rgba(${GREEN},0) 0%, rgba(${GREEN},0.55) 25%, rgba(${GREEN},1) 50%, rgba(${GREEN},0.55) 75%, rgba(${GREEN},0) 100%)`,
                  backgroundSize: '200% 100%',
                  animation: 'roadPulse 2.2s linear infinite',
                  opacity: Math.min(1, progress * 1.5),
                }}
              />
            </Box>

            {steps.map((step, index) => {
              const v = getVisual(index);
              const isActive = index === activeStep;
              const Icon = v.Icon;

              const isFirst = index === 0;
              const isLast = index === steps.length - 1;
              const isTop = index % 2 === 1;

              // Первый и последний — всегда снизу; промежуточные — шахматка
              const isBelow = isFirst || isLast || !isTop;

              const labelStyle: React.CSSProperties = isBelow
                ? {
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    paddingTop: rem(40),
                    textAlign: 'center',
                    width: rem(150),
                  }
                : {
                    position: 'absolute',
                    bottom: '50%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    paddingBottom: rem(40),
                    textAlign: 'center',
                    width: rem(140),
                  };

              return (
                <Box
                  key={step.id}
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    width: rem(STEP_WIDTH),
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ThemeIcon
                    radius="xl"
                    variant="filled"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      backgroundColor: v.bg,
                      color: v.color,
                      border: `1px solid ${v.border}`,
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      boxShadow: isActive
                        ? `0 8px 24px -8px rgba(16,24,40,0.25), 0 0 0 5px rgba(${GREEN}, 0.12)`
                        : '0 8px 24px -8px rgba(16,24,40,0.18)',
                      transition: 'all 0.3s ease',
                      width: BADGE_SIZE,
                      height: BADGE_SIZE,
                      minWidth: BADGE_SIZE,
                      minHeight: BADGE_SIZE,
                    }}
                  >
                    <Icon size={v.isCompleted ? 24 : 26} stroke={v.stroke} />
                  </ThemeIcon>

                  <Box style={labelStyle}>
                    <Text fz={rem(12)} c="dimmed" fw={600}>
                      Этап {step.id}
                    </Text>
                    <Text fz={rem(13)} c="#242424" fw={700} style={{ lineHeight: 1.2 }}>
                      {step.title}
                    </Text>
                    <Text fz={rem(10)} c="#242424" opacity={0.6} style={{ lineHeight: 1.3 }}>
                      {step.desc}
                    </Text>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* МОБИЛКА */}
          <Box hiddenFrom="md" style={{ position: 'relative', paddingInline: rem(16) }}>
            <Box
              style={{
                position: 'absolute',
                top: rem(28),
                bottom: rem(28),
                left: rem(44),
                width: rem(LINE),
                backgroundColor: '#242424',
                opacity: 0.15,
                borderRadius: rem(99),
                zIndex: 0,
              }}
            />
            <Box
              style={{
                position: 'absolute',
                top: rem(28),
                left: rem(44),
                width: rem(LINE),
                height: `calc((100% - ${rem(56)}) * ${progress})`,
                borderRadius: rem(99),
                backgroundColor: '#242424',
                overflow: 'hidden',
                zIndex: 1,
                transition: 'height 0.15s linear',
              }}
            >
              <Box
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `linear-gradient(180deg, rgba(${GREEN},0) 0%, rgba(${GREEN},0.7) 50%, rgba(${GREEN},1) 100%)`,
                  backgroundSize: '100% 200%',
                  animation: 'roadPulse 2.2s linear infinite',
                }}
              />
            </Box>

            {steps.map((step, index) => {
              const v = getVisual(index);
              const Icon = v.Icon;
              return (
                <Group
                  key={step.id}
                  align="flex-start"
                  gap="md"
                  mb="lg"
                  style={{ position: 'relative', zIndex: 2 }}
                >
                  <ThemeIcon
                    radius="xl"
                    variant="filled"
                    style={{
                      backgroundColor: v.bg,
                      color: v.color,
                      border: `1px solid ${v.border}`,
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      flexShrink: 0,
                      width: BADGE_SIZE,
                      height: BADGE_SIZE,
                      minWidth: BADGE_SIZE,
                      minHeight: BADGE_SIZE,
                    }}
                  >
                    <Icon size={24} stroke={v.stroke} />
                  </ThemeIcon>
                  <Box style={{ flex: 1 }}>
                    <Text fz={rem(12)} c="dimmed" fw={600}>
                      Этап {step.id}
                    </Text>
                    <Text fz={rem(16)} c="#242424" fw={700}>
                      {step.title}
                    </Text>
                    <Text fz={rem(12)} c="#242424" opacity={0.7}>
                      {step.desc}
                    </Text>
                  </Box>
                </Group>
              );
            })}
          </Box>
        </Container>
      </Box>

      <style>{`
        @keyframes roadPulse {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </Box>
  );
}
