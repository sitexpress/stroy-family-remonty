import React from 'react';
import { Scene } from '@gfazioli/mantine-scene';
import { Container, Title, Text, Box, Paper, rem } from '@mantine/core';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps'; // <--- Импорт ScrollReveal

// Списки брендов
const topBrands = [
  { name: 'ATLAS CONCORDE', country: 'ИТАЛИЯ' },
  { name: 'FAP CERAMICHE', country: 'ИТАЛИЯ' },
  { name: 'ITALON', country: 'ИТАЛИЯ' },
  { name: 'LAMINAM', country: 'ИТАЛИЯ' },
  { name: 'Fila', country: 'ИТАЛИЯ' },
  { name: 'kerakoll', country: 'ИТАЛИЯ' },
  { name: 'MARAZZI', country: 'ИТАЛИЯ' },
];

const bottomBrands = [
  { name: 'GROHE', country: 'ГЕРМАНИЯ' },
  { name: 'DURAVIT', country: 'ГЕРМАНИЯ' },
  { name: 'Villeroy & Boch', country: 'ГЕРМАНИЯ' },
  { name: 'SCHLÜTER', country: 'ГЕРМАНИЯ' },
  { name: 'KNAUF', country: 'ГЕРМАНИЯ' },
  { name: 'Caparol', country: 'ГЕРМАНИЯ' },
  { name: 'hansgrohe', country: 'ГЕРМАНИЯ' },
];

// Компонент одной плашки бренда
const BrandCard = ({ name, country }: { name: string; country: string }) => (
  <Paper
    shadow="lg"
    radius="xl"
    px="xl"
    py="md"
    withBorder
    style={{
      backgroundColor: '#fff',
      borderColor: 'rgba(201, 169, 106, 0.2)', // Тонкая золотистая рамка
      minWidth: rem(220),
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'transform 200ms ease, boxShadow 200ms ease',
      cursor: 'default',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 12px 24px -8px rgba(80, 60, 30, 0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--mantine-shadow-lg)';
    }}
  >
    <Text
      fz={rem(16)}
      fw={700}
      c="#242424"
      style={{
        letterSpacing: '0.05em',
        whiteSpace: 'nowrap',
        fontFamily: 'serif', // Для имитации логотипов
      }}
    >
      {name}
    </Text>
    <Text fz={rem(10)} c="dimmed" mt={4} style={{ letterSpacing: '0.1em', fontWeight: 600 }}>
      {country}
    </Text>
  </Paper>
);

export function BrandsSection() {
  return (
    <Box
      py={{ base: 60, md: 100 }}
      style={{
        backgroundColor: '#e3d8d8', // Цвет фона из Hero
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Container size="xl" style={{ maxWidth: rem(1200) }}>
        {/* Оборачиваем заголовок и текст в ScrollReveal */}
        <ScrollReveal delay={0.1}>
          <Box mb={{ base: 40, md: 60 }} maw={rem(600)}>
            {/* 1. Надзаголовок с разрядкой */}
            <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424" mb="xs">
              МАТЕРИАЛЫ И БРЕНДЫ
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
              Работаем с брендами
            </Title>

            {/* 3. Описание */}
            <Text fz="lg" lh={1.6} c="#242424" mb="xl">
              Итальянские и немецкие строительные и отделочные материалы: керамика, строительная
              химия, инженерия и сантехника от лидеров европейского рынка.
            </Text>
          </Box>
        </ScrollReveal>
      </Container>

      {/* Оборачиваем бегущие строки в ScrollReveal */}
      <ScrollReveal delay={0.2}>
        <Box style={{ position: 'relative', width: '100%' }}>
          {/* Градиентные маски по краям для плавного исчезновения */}
          <Box
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: rem(100),
              background: 'linear-gradient(to right, #e3d8d8 0%, transparent 100%)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />
          <Box
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: rem(100),
              background: 'linear-gradient(to left, #e3d8d8 0%, transparent 100%)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />

          {/* Верхняя строка (движется влево) */}
          <Box
            style={{
              display: 'flex',
              gap: rem(24),
              marginBottom: rem(24),
              animation: 'marqueeLeft 30s linear infinite',
              width: 'max-content',
            }}
          >
            {/* Дублируем массив для бесшовности */}
            {[...topBrands, ...topBrands].map((brand, index) => (
              <BrandCard key={`top-${index}`} name={brand.name} country={brand.country} />
            ))}
          </Box>

          {/* Нижняя строка (движется вправо) */}
          <Box
            style={{
              display: 'flex',
              gap: rem(24),
              animation: 'marqueeRight 30s linear infinite',
              width: 'max-content',
            }}
          >
            {/* Дублируем массив для бесшовности */}
            {[...bottomBrands, ...bottomBrands].map((brand, index) => (
              <BrandCard key={`bottom-${index}`} name={brand.name} country={brand.country} />
            ))}
          </Box>
        </Box>
      </ScrollReveal>

      {/* CSS для анимации бегущей строки */}
      <style>
        {`
          @keyframes marqueeLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); } /* Сдвиг на половину ширины контейнера */
          }
          @keyframes marqueeRight {
            0% { transform: translateX(-50%); } /* Начинаем с середины */
            100% { transform: translateX(0); }
          }
        `}
      </style>
    </Box>
  );
}
