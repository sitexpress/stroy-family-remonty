import { Link } from 'react-router-dom';
import { Container, Title, Text, Button, Box, Group, rem, SimpleGrid, Paper } from '@mantine/core';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps';

// Данные проектов
const projects = [
  {
    id: 1,
    title: 'Квартира 120 м²',
    location: 'ЖК Аллея Парк',
    img: '/images/portfolio/1.jpg',
  },
  {
    id: 2,
    title: 'Вилла 450 м²',
    location: 'Хоста, Сочи',
    img: '/images/portfolio/2.jpg',
  },
  {
    id: 3,
    title: 'Квартира 85 м²',
    location: 'ЖК Сочи Парк',
    img: '/images/portfolio/3.jpg',
  },
  {
    id: 4,
    title: 'Дом 230 м²',
    location: 'Красная Поляна',
    img: '/images/portfolio/4.jpg',
  },
];

export function ProjectsSection() {
  return (
    <Box py={{ base: 60, md: 100 }} style={{ backgroundColor: '#e3d8d8' }}>
      <Container size="xl" style={{ maxWidth: rem(1200) }}>
        {/* Заголовок и кнопка */}
        <ScrollReveal delay={0.1}>
          <Group justify="space-between" align="flex-end" mb="xl">
            <ScrollReveal delay={0.1}>
              <Box mb={{ base: 40, md: 60 }} maw={rem(600)}>
                {/* 1. Надзаголовок с разрядкой */}
                <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424" mb="xs">
                  Реализованные в жизнь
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
                  Проекты
                </Title>

                {/* 3. Описание */}
                <Text fz="lg" lh={1.6} c="#242424">
                  Решения, проверенные в проектах - от бюджетного до премиального
                </Text>
              </Box>
            </ScrollReveal>
            <Button
              component={Link}
              to="/portfolio"
              variant="outline"
              radius="xl"
              size="md"
              style={{
                borderColor: 'rgba(36, 36, 36, 0.2)',
                color: '#242424',
                fontWeight: 500,
                transition: 'all 0.2s ease',
              }}
              styles={{
                root: {
                  '&:hover': {
                    backgroundColor: 'rgba(36, 36, 36, 0.05)',
                    borderColor: 'rgba(36, 36, 36, 0.4)',
                  },
                },
              }}
            >
              Смотреть все проекты
            </Button>
          </Group>
        </ScrollReveal>

        {/* Сетка проектов */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={0.2 + index * 0.1}>
              <Box
                style={{
                  position: 'relative',
                  height: '400px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 12px 32px -8px rgba(16, 24, 40, 0.15)',
                  transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                }}
                // Добавляем ховер-эффект при наведении на карточку
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 24px 48px -12px rgba(16, 24, 40, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 12px 32px -8px rgba(16, 24, 40, 0.15)';
                }}
              >
                {/* Картинка */}
                <img
                  src={project.img}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  // Легкий зум картинки при наведении
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />

                {/* Плашка с текстом */}
                <Box
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                    backgroundColor: 'rgba(36, 36, 36, 0.85)',
                    backdropFilter: 'blur(8px)',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <Text fz="lg" fw={600} c="#fff" mb={4}>
                    {project.title}
                  </Text>
                  <Text fz="sm" c="rgba(255, 255, 255, 0.7)">
                    {project.location}
                  </Text>
                </Box>
              </Box>
            </ScrollReveal>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
