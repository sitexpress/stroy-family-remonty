// import { Container, Title, Text, Grid, TextInput, Select, NumberInput, Button, Paper, Group, Box } from '@mantine/core';

// export function HeroSection() {
//   return (
//     <Box py={80} style={{ backgroundColor: '#f8f9fa' }}>
//       <Container size="xl" h="55vh">
//         <Grid gutter={50} align="center">
//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <Title order={1} size="3rem" lh={1.1} mb="md">
//               Дизайнерский ремонт квартир под ключ
//             </Title>
//             <Text size="xl" fw={700} c="domeo-teal.6" mb="xl">
//               от 14 000 руб. за кв. м.
//             </Text>
//             <Text size="md" c="dimmed" mb="xl">
//               Узнайте примерную стоимость ремонта Вашей квартиры. Получите расчет за 60 секунд.
//             </Text>
//           </Grid.Col>
//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <Paper shadow="md" p="xl" radius="lg" withBorder>
//               <Text fw={700} size="lg" mb="md">Рассчитать стоимость</Text>
//               <Grid>
//                 <Grid.Col span={6}>
//                   <Select label="Тип помещения" placeholder="Квартира" data={['Квартира', 'Дом', 'Офис']} />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Select label="Вид ремонта" placeholder="Капитальный" data={['Капитальный', 'Косметический', 'Дизайнерский']} />
//                 </Grid.Col>
//                 <Grid.Col span={12}>
//                   <NumberInput label="Площадь помещения (м²)" placeholder="55" min={1} />
//                 </Grid.Col>
//                 <Grid.Col span={12}>
//                   <Button fullWidth color="domeo-teal" size="md" mt="sm">Получить расчет</Button>
//                 </Grid.Col>
//               </Grid>
//             </Paper>
//           </Grid.Col>
//         </Grid>
//       </Container>
//     </Box>
//   );
// }

// import { Container, Title, Text, Grid, Select, NumberInput, Button, Paper, Group, Box, Checkbox, Anchor } from '@mantine/core';

// export function HeroSection() {
//   return (
//     <Box
//       py={80}
//       style={{
//         position: 'relative',
//         // ЗАМЕНИТЕ ССЫЛКУ НИЖЕ НА СВОЕ ИЗОБРАЖЕНИЕ
//         backgroundImage: 'url("https://cdn.prod.website-files.com/6604cf782f83fed9e52f3cb3/669833fc9c31d30c2fd659d1_WhatsApp%20Image%202023-12-06%20at%209.22.31%20AM%20(1).jpeg")',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundColor: '#000', // fallback
//       }}
//     >
//       {/* Затемняющий слой */}
//       <Box
//         style={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.7)', // Настройте прозрачность по вкусу (0.7 = 70% затемнения)
//           zIndex: 1,
//         }}
//       />

//       <Container size="xl" h="55vh" style={{ position: 'relative', zIndex: 2 }}>
//         <Grid gutter={50} align="center" h="100%">
//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <Title order={1} size="2.5rem" lh={1.1} mb="md" c="white" style={{ textTransform: 'uppercase' }}>
//               Дизайнерский ремонт квартир под ключ
//             </Title>
//             <Text size="2xl" fw={500} c="white" mb="xl">
//               от 14 000 руб. за кв. м.
//             </Text>
//             <Text size="md" c="gray.4" mb="xl" maw={400}>
//               Узнайте примерную стоимость ремонта Вашей квартиры. Получите расчет за 60 секунд.
//             </Text>
//           </Grid.Col>

//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <Paper 
//               shadow="xl" 
//               p="xl" 
//               radius="lg" 
//               style={{ 
//                 backgroundColor: 'rgba(30, 30, 30, 0.85)', // Темный полупрозрачный фон формы
//                 backdropFilter: 'blur(10px)', // Эффект размытия (стекло)
//                 border: '1px solid rgba(255,255,255,0.1)'
//               }}
//             >
//               <Text fw={600} size="lg" mb="md" c="white" ta="center">
//                 Узнайте примерную стоимость<br/>ремонта Вашей квартиры
//               </Text>
              
//               <Grid>
//                 <Grid.Col span={6}>
//                   <Select 
//                     label="Тип помещения" 
//                     placeholder="Квартира" 
//                     data={['Квартира', 'Дом', 'Офис']} 
//                     styles={{ label: { color: '#ccc' }, input: { backgroundColor: 'transparent', color: '#fff', borderColor: '#444' } }}
//                   />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Select 
//                     label="Вид ремонта" 
//                     placeholder="Дизайнерский" 
//                     data={['Капитальный', 'Косметический', 'Дизайнерский']} 
//                     styles={{ label: { color: '#ccc' }, input: { backgroundColor: 'transparent', color: '#fff', borderColor: '#444' } }}
//                   />
//                 </Grid.Col>
//                 <Grid.Col span={12}>
//                   <NumberInput 
//                     label="Площадь помещения" 
//                     placeholder="Например, 76" 
//                     min={1} 
//                     rightSection={<Text size="sm" c="dimmed">м²</Text>}
//                     styles={{ label: { color: '#ccc' }, input: { backgroundColor: 'transparent', color: '#fff', borderColor: '#444' } }}
//                   />
//                 </Grid.Col>
//               </Grid>

//               <Text size="sm" c="gray.4" ta="center" mt="md" mb="xs">
//                 Получите расчет за 60 секунд
//               </Text>

//               <NumberInput 
//                 placeholder="+7 (___) ___-__-__" 
//                 size="md"
//                 mb="md"
//                 styles={{ 
//                   input: { 
//                     backgroundColor: '#fff', 
//                     color: '#000',
//                     border: 'none'
//                   } 
//                 }}
//               />

//               <Button 
//                 fullWidth 
//                 size="md" 
//                 radius="xl"
//                 style={{ 
//                   backgroundColor: '#c3ff00', // Яркий салатовый цвет
//                   color: '#000',
//                   fontWeight: 600
//                 }}
//               >
//                 Узнать стоимость
//               </Button>

//               <Checkbox 
//                 mt="md"
//                 size="xs"
//                 label={<Text size="xs" c="gray.5">Я согласен с <Anchor href="#" c="gray.5" style={{textDecoration: 'underline'}}>политикой обработки персональных данных</Anchor></Text>}
//                 styles={{ input: { borderColor: '#555', backgroundColor: 'transparent' } }}
//               />
//             </Paper>
//           </Grid.Col>
//         </Grid>
//       </Container>
//     </Box>
//   );
// }


import { Container, Title, Text, Grid, Select, NumberInput, Button, Paper, Group, Box, Checkbox, Anchor, TextInput } from '@mantine/core';

export function HeroSection() {
  return (
    <Box
      py={80}
      style={{
        position: 'relative',
        // ЗАМЕНИТЕ ССЫЛКУ НИЖЕ НА СВОЕ ИЗОБРАЖЕНИЕ
        backgroundImage: 'url("https://cdn.prod.website-files.com/6604cf782f83fed9e52f3cb3/669833fc9c31d30c2fd659d1_WhatsApp%20Image%202023-12-06%20at%209.22.31%20AM%20(1).jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#000', // fallback
      }}
    >
      {/* Затемняющий слой */}
      <Box
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)', // Настройте прозрачность по вкусу
          zIndex: 1,
        }}
      />

      <Container size="xl" h="55vh" style={{ position: 'relative', zIndex: 2 }}>
        <Grid gutter={50} align="center" h="100%">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title order={1} size="2.5rem" lh={1.1} mb="md" c="white" style={{ textTransform: 'uppercase' }}>
              Дизайнерский ремонт квартир под ключ
            </Title>
            {/* Применил цвет #ff8066 для цены (раньше был салатовый/зеленый) */}
            <Text size="2xl" fw={500} c="#ff8066" mb="xl">
              от 14 000 руб. за кв. м.
            </Text>
            <Text size="md" c="gray.4" mb="xl" maw={400}>
              Узнайте примерную стоимость ремонта Вашей квартиры. Получите расчет за 60 секунд.
            </Text>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Paper 
              shadow="xl" 
              p="xl" 
              radius="lg" 
              style={{ 
                backgroundColor: 'rgba(30, 30, 30, 0.85)', // Темный полупрозрачный фон формы
                backdropFilter: 'blur(10px)', // Эффект размытия (стекло)
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <Text fw={600} size="lg" mb="md" c="white" ta="center">
                Узнайте примерную стоимость<br/>ремонта Вашей квартиры
              </Text>
              
              <Grid>
                <Grid.Col span={6}>
                  <Select 
                    label="Тип помещения" 
                    placeholder="Квартира" 
                    data={['Квартира', 'Дом', 'Офис']} 
                    styles={{ 
                      label: { color: '#ccc' }, 
                      input: { backgroundColor: 'transparent', color: '#fff', borderColor: '#444' },
                      dropdown: { backgroundColor: '#222', borderColor: '#444' },
                      option: { color: '#fff', '&[data-hovered]': { backgroundColor: '#333' } }
                    }}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Select 
                    label="Вид ремонта" 
                    placeholder="Дизайнерский" 
                    data={['Капитальный', 'Косметический', 'Дизайнерский']} 
                    styles={{ 
                      label: { color: '#ccc' }, 
                      input: { backgroundColor: 'transparent', color: '#fff', borderColor: '#444' },
                      dropdown: { backgroundColor: '#222', borderColor: '#444' },
                      option: { color: '#fff', '&[data-hovered]': { backgroundColor: '#333' } }
                    }}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <NumberInput 
                    label="Площадь помещения" 
                    placeholder="Например, 76" 
                    min={1} 
                    rightSection={<Text size="sm" c="dimmed">м²</Text>}
                    styles={{ label: { color: '#ccc' }, input: { backgroundColor: 'transparent', color: '#fff', borderColor: '#444' } }}
                  />
                </Grid.Col>
              </Grid>

              <Text size="sm" c="gray.4" ta="center" mt="md" mb="xs">
                Получите расчет за 60 секунд
              </Text>

              {/* Изменил на TextInput для корректного ввода телефона */}
              <TextInput 
                placeholder="+7 (___) ___-__-__" 
                size="md"
                mb="md"
                styles={{ 
                  input: { 
                    backgroundColor: '#fff', 
                    color: '#000',
                    border: 'none',
                    '&:focus': { outline: 'none', boxShadow: 'none' }
                  } 
                }}
              />

              {/* Кнопка: #ff8066 по умолчанию, #c34a36 при наведении */}
              <Button 
                fullWidth 
                size="md" 
                radius="xl"
                style={{ 
                  backgroundColor: '#ff8066',
                  color: '#000',
                  fontWeight: 600,
                  transition: 'background-color 0.2s ease',
                }}
                styles={{
                  root: {
                    '&:hover': {
                      backgroundColor: '#c34a36',
                    },
                  },
                }}
              >
                Узнать стоимость
              </Button>

              {/* Чекбокс: #ff8066 по умолчанию, #c34a36 при наведении */}
              <Checkbox 
                mt="md"
                size="xs"
                label={<Text size="xs" c="gray.5">Я согласен с <Anchor href="#" c="gray.5" style={{textDecoration: 'underline'}}>политикой обработки персональных данных</Anchor></Text>}
                styles={{ 
                  input: { 
                    borderColor: '#555', 
                    backgroundColor: 'transparent',
                    '&:checked': {
                      backgroundColor: '#ff8066',
                      borderColor: '#ff8066',
                    },
                    '&:hover': {
                      borderColor: '#c34a36',
                    }
                  } 
                }}
              />
            </Paper>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}