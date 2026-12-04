// import { Container, SimpleGrid, Paper, Title, Text, ThemeIcon } from '@mantine/core';
// import { IconShieldCheck, IconTrophy, IconRulerMeasure } from '@tabler/icons-react';

// const features = [
//   { icon: IconShieldCheck, title: 'Дизайнеры-архитекторы', desc: 'с образованием: МАРХИ, Британская Высшая Школа Дизайна, МГХПА' },
//   { icon: IconShieldCheck, title: 'Фиксированная цена', desc: 'гарантирована по договору, без изменений' },
//   { icon: IconTrophy, title: '100+ проектов', desc: 'выполнили в самых элитных ЖК Москвы' },
//   { icon: IconRulerMeasure, title: '100% соблюдение', desc: 'технологий ремонта по ГОСТ' },
// ];

// export function FeaturesSection() {
//   return (
//     <Container size="xl" py={80}>
//       <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl" >
//         {features.map((feature) => (
//           <Paper
//             key={feature.title}
//             p="xl" // Чуть увеличил отступ для красоты
//             radius="md"
//             withBorder // Добавил рамку
//             style={{
//               transition: 'all 0.2s ease',
//               cursor: 'default',
//             }}
//             styles={{
//               root: {
//                 '&:hover': {
//                   borderColor: '#ff8066', // Рамка меняет цвет при наведении
//                   boxShadow: '0 4px 12px rgba(255, 128, 102, 0.15)', // Легкая тень с оттенком акцента
//                   transform: 'translateY(-2px)', // Легкий подъем
//                 },
//               },
//             }}
//           >
//             <ThemeIcon
//               size={48}
//               radius="md"
//               variant="light"
//               style={{
//                 backgroundColor: 'rgba(255, 128, 102, 0.1)', // Полупрозрачный фон иконки
//                 color: '#ff8066' // Цвет иконки
//               }}
//               mb="md"
//             >
//               <feature.icon size={28} />
//             </ThemeIcon>
//             <Title order={3} size="h5" mb={4}>{feature.title}</Title>
//             <Text size="sm" c="dimmed">{feature.desc}</Text>
//           </Paper>
//         ))}
//       </SimpleGrid>
//     </Container>
//   );
// }

import { Container, SimpleGrid, Paper, Title, Text, ThemeIcon, Box } from '@mantine/core'
import { IconShieldCheck, IconTrophy, IconRulerMeasure } from '@tabler/icons-react'

const features = [
  {
    icon: IconShieldCheck,
    title: 'Дизайнеры-архитекторы',
    desc: 'с образованием: МАРХИ, Британская Высшая Школа Дизайна, МГХПА',
  },
  {
    icon: IconShieldCheck,
    title: 'Фиксированная цена',
    desc: 'гарантирована по договору, без изменений',
  },
  { icon: IconTrophy, title: '100+ проектов', desc: 'выполнили в самых элитных ЖК Москвы' },
  { icon: IconRulerMeasure, title: '100% соблюдение', desc: 'технологий ремонта по ГОСТ' },
]

export function FeaturesSection() {
  return (
    <div style={{ background: '#242424' }}>
      <Container
        size="xl"
        pt={{ base: 40, md: 80 }}
        pb={{ base: 40, md: 80 }}
        style={{ background: '#242424' }}
      >
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl">
          {features.map((feature) => (
            <Paper
              key={feature.title}
              p="xl"
              radius="md"
              withBorder
              style={{
                transition: 'all 0.2s ease',
                cursor: 'default',
              }}
              styles={{
                root: {
                  '&:hover': {
                    borderColor: '#ff8066',
                    boxShadow: '0 4px 12px rgba(255, 128, 102, 0.15)',
                    transform: 'translateY(-2px)',
                  },
                },
              }}
            >
              <ThemeIcon
                // size={48}
                radius="md"
                variant="light"
                style={{
                  backgroundColor: 'rgba(255, 128, 102, 0.1)',
                  color: '#ff8066',
                }}
                mb="md"
              >
                <feature.icon size={28} />
              </ThemeIcon>
              <Title order={3} size="h5" mb={4}>
                {feature.title}
              </Title>
              <Text size="sm" c="dimmed">
                {feature.desc}
              </Text>
            </Paper>
          ))}
        </SimpleGrid>
      </Container>
    </div>
  )
}
