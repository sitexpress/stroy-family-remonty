// import { Container, Grid, Title, Text, Button, Box, Image } from '@mantine/core'

// export function VideoSection() {
//   return (
//     <Box py={{ base: 60, md: 80 }} style={{ overflow: 'hidden', position: 'relative' }}>
//       {/* Огромная полупрозрачная надпись на фоне (как на скриншоте) */}
//       <Text
//         style={{
//           position: 'absolute',
//           top: '35%',
//           left: '-24%',
//           fontSize: '16vh',
//           fontWeight: 900,
//           color: '#f4f4f4', // Светло-серый, чтобы не отвлекать
//           zIndex: 0,
//           lineHeight: 1,
//           userSelect: 'none',
//           pointerEvents: 'none',
//           rotate: '90deg',
//         }}
//       >
//         StroyFamily
//       </Text>

//       <Container size="md" style={{ position: 'relative', zIndex: 1 }}>
//         <Grid align="center">
//           {/* ЛЕВАЯ КОЛОНКА: Карта и цифры */}
//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <Box style={{ position: 'relative', textAlign: 'center' }}>
//               {/* Обертка для карты, чтобы ограничить размер */}
//               <Box style={{ position: 'relative', maxWidth: 500, margin: '0 auto' }}>
//                 {/* Плейсхолдер карты. Вам нужно будет заменить src на свою карту */}
//                 <Image
//                   src="/images/map.jpg"
//                   alt="Карта объектов"
//                   style={{
//                     borderRadius: '12px',
//                     border: '1px solid #eee',
//                     width: '100%',
//                   }}
//                 />

//                 {/* Цифра поверх карты по центру */}
//                 <Box
//                   style={{
//                     position: 'absolute',
//                     top: '55%', // Чуть ниже центра, как на макете
//                     left: '50%',
//                     transform: 'translate(-50%, -50%)',
//                     backgroundColor: 'rgba(255,255,255,0.95)',
//                     padding: '20px 40px',
//                     borderRadius: '50%',
//                     boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
//                     width: '160px',
//                     height: '160px',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                   }}
//                 >
//                   <Text
//                     style={{ fontSize: '3.5rem', fontWeight: 900, lineHeight: 1, color: '#242424' }}
//                   >
//                     35
//                   </Text>
//                 </Box>
//               </Box>

//               {/* Текст под картой */}
//               <Box ta="center" mt="xl">
//                 <Title
//                   order={2}
//                   style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1.3, color: '#fff' }}
//                 >
//                   35 объектов в Сочи, Адлере
//                   <br /> и Красной Поляне
//                 </Title>
//                 <Text size="lg" c="dimmed" mt="xs" fw={500}>
//                   ремонтируем прямо сейчас
//                 </Text>
//               </Box>
//             </Box>
//           </Grid.Col>

//           {/* ПРАВАЯ КОЛОНКА: Видео и кнопка */}
//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <Box
//               style={{
//                 position: 'relative',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//               }}
//             >
//               {/* Контейнер с видео (вертикальное 9:16, как в вашем коде) */}
//               <div
//                 style={{
//                   position: 'relative',
//                   paddingTop: '140%',
//                   width: '80%',
//                   maxWidth: 400, // Ограничиваем ширину, чтобы не было гигантским
//                   borderRadius: '16px',
//                   overflow: 'hidden',
//                   boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
//                 }}
//               >
//                 <iframe
//                   // Добавлены autoplay=1&muted=1 для автовоспроизведения без звука
//                   src="https://kinescope.io/embed/sHfx4jizqoH7twspXMMULu?autoplay=1&muted=1"
//                   allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;"
//                   frameBorder="0"
//                   allowFullScreen
//                   style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, border: "10px solid white", borderRadius: "12px" }}
//                 ></iframe>
//               </div>

//               {/* Кнопка под видео */}
//               <Box ta="center" mt="lg">
//                 <Button
//                   radius="xl"
//                   size="lg"
//                   style={{
//                     backgroundColor: '#ff8066',
//                     color: '#fff',
//                     fontWeight: 600,
//                     padding: '0 40px',
//                     height: 56,
//                     transition: 'background-color 0.2s ease',
//                   }}
//                   styles={{
//                     root: {
//                       '&:hover': {
//                         backgroundColor: '#c34a36',
//                       },
//                     },
//                   }}
//                 >
//                   Рассчитать стоимость
//                 </Button>
//                 <Text size="sm" c="dimmed" mt="xs">
//                   за 60 секунд
//                 </Text>
//               </Box>
//             </Box>
//           </Grid.Col>
//         </Grid>
//       </Container>
//     </Box>
//   )
// }

// ---------------------------------

// import { Container, Grid, Title, Text, Button, Box, Image } from '@mantine/core'

// export function VideoSection() {
//   return (
//     <Box pt={{ base: 480, md: 80 }} pb={80} style={{ overflow: 'hidden', position: 'relative' }}>
//       {/* Огромная полупрозрачная надпись на фоне */}
//       {/* Скрываем её на мобилках и планшетах, чтобы не мешала */}
//       <Box visibleFrom="lg">
//         <Text
//           style={{
//             position: 'absolute',
//             top: '35%',
//             left: '-24%',
//             fontSize: '16vh',
//             fontWeight: 900,
//             color: '#f4f4f4',
//             zIndex: 0,
//             lineHeight: 1,
//             userSelect: 'none',
//             pointerEvents: 'none',
//             rotate: '90deg',
//           }}
//         >
//           StroyFamily
//         </Text>
//       </Box>

//       <Container size="md" style={{ position: 'relative', zIndex: 1 }}>
//         <Grid align="center">
//           {/* ================= ВИДЕО И КНОПКА ================= */}
//           {/* На мобильных показываем первым (order 1), на десктопе вторым (order 2) */}
//           <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 1, md: 2 }}>
//             <Box
//               style={{
//                 position: 'relative',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//               }}
//             >
//               {/* Контейнер с видео */}
//               <div
//                 style={{
//                   position: 'relative',
//                   paddingTop: '140%', // Пропорции
//                   width: '100%',
//                   maxWidth: 320, // Ограничил ширину, чтобы на планшетах не было гигантским
//                   borderRadius: '16px',
//                   overflow: 'hidden',
//                   boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
//                 }}
//               >
//                 <iframe
//                   src="https://kinescope.io/embed/sHfx4jizqoH7twspXMMULu?autoplay=1&muted=1"
//                   allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;"
//                   frameBorder="0"
//                   allowFullScreen
//                   style={{
//                     position: 'absolute',
//                     width: '100%',
//                     height: '100%',
//                     top: 0,
//                     left: 0,
//                     border: '10px solid white',
//                     borderRadius: '12px',
//                   }}
//                 ></iframe>
//               </div>

//               {/* Кнопка под видео */}
//               <Box ta="center" mt="lg" w="100%">
//                 <Button
//                   radius="xl"
//                   size="md" // Чуть уменьшил на мобилках
//                   style={{
//                     backgroundColor: '#ff8066',
//                     color: '#fff',
//                     fontWeight: 600,
//                     padding: '0 32px',
//                     height: 50,
//                     transition: 'background-color 0.2s ease',
//                     width: '100%', // На мобильных кнопка на всю ширину контейнера
//                     maxWidth: 320, // Но не шире видео
//                   }}
//                   styles={{
//                     root: {
//                       '&:hover': {
//                         backgroundColor: '#c34a36',
//                       },
//                     },
//                   }}
//                 >
//                   Рассчитать стоимость
//                 </Button>
//                 <Text size="sm" c="dimmed" mt="xs">
//                   за 60 секунд
//                 </Text>
//               </Box>
//             </Box>
//           </Grid.Col>

//           {/* ================= КАРТА И ЦИФРЫ ================= */}
//           {/* На мобильных показываем вторым (order 2), на десктопе первым (order 1) */}
//           <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 2, md: 1 }}>
//             <Box style={{ position: 'relative', textAlign: 'center', mt: { base: 'xl', md: 0 } }}>
//               {/* Обертка для карты */}
//               <Box style={{ position: 'relative', maxWidth: 400, margin: '0 auto' }}>
//                 <Image
//                   src="/images/map.jpg"
//                   alt="Карта объектов"
//                   style={{
//                     borderRadius: '12px',
//                     border: '1px solid #eee',
//                     width: '100%',
//                   }}
//                 />

//                 {/* Цифра поверх карты по центру */}
//                 <Box
//                   style={{
//                     position: 'absolute',
//                     top: '50%',
//                     left: '50%',
//                     transform: 'translate(-50%, -50%)',
//                     backgroundColor: 'rgba(255,255,255,0.95)',
//                     padding: '20px',
//                     borderRadius: '50%',
//                     boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
//                     width: '120px', // Уменьшил для мобилок
//                     height: '120px',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                   }}
//                 >
//                   <Text
//                     style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, color: '#242424' }}
//                   >
//                     35
//                   </Text>
//                 </Box>
//               </Box>

//               {/* Текст под картой */}
//               <Box ta="center" mt="md">
//                 <Title
//                   order={2}
//                   // Цвет изменил на черный, так как белый текст на белом фоне (по умолчанию) не виден
//                   style={{ fontSize: '1.4rem', fontWeight: 800, lineHeight: 1.3, color: '#fff' }}
//                 >
//                   35 объектов в Сочи, Адлере
//                   <br /> и Красной Поляне
//                 </Title>
//                 <Text size="md" c="dimmed" mt="xs" fw={500}>
//                  ------ ремонтируем прямо сейчас ------
//                 </Text>
//               </Box>
//             </Box>

//           </Grid.Col>
//         </Grid>
//       </Container>
//     </Box>
//   )
// }

import { Container, Grid, Title, Text, Button, Box, Image, ThemeIcon } from '@mantine/core'
import { IconMapPin } from '@tabler/icons-react'

// Координаты для 18 иконок (примерные, в процентах)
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
]

export function VideoSection() {
  return (
    <Box
      pt={{ base: 80, md: 80 }}
      pb={{ base: 0, md: 80 }}
      style={{ overflow: 'hidden', position: 'relative', background: '#242424' }}
    >
      {/* Фоновая надпись */}
      <Box visibleFrom="md">
        <Text
          style={{
            position: 'absolute',
            top: '40%',
            left: '-25%',
            fontSize: '16vh',
            fontWeight: 900,
            color: '#f4f4f4',
            zIndex: 0,
            lineHeight: 1,
            userSelect: 'none',
            pointerEvents: 'none',
            rotate: '90deg',
          }}
        >
          StroyFamily
        </Text>
      </Box>
      <Box hiddenFrom="md">
        <Text
          style={{
            position: 'absolute',
            top: '-3vh',
            left: '4vw',
            fontSize: '7vh',
            fontWeight: 900,
            color: 'rgba(244, 244, 244, 0.1)',
            zIndex: 0,
            lineHeight: 1,
            userSelect: 'none',
            pointerEvents: 'none',
            rotate: '0deg',
            
          }}
        >
          StroyFamily
        </Text>
      </Box>
      <Container size="md" style={{ position: 'relative', zIndex: 1 }}>
        <Grid align="center">
          {/* ПРАВАЯ КОЛОНКА (ВИДЕО) */}
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 1, md: 2 }}>
            <Box
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  paddingTop: '140%',
                  width: '100%',
                  maxWidth: 320,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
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
                    border: '10px solid white',
                    borderRadius: '12px',
                  }}
                ></iframe>
              </div>

              <Box ta="center" mt="lg" w="100%">
                <Button
                  radius="xl"
                  size="md"
                  style={{
                    backgroundColor: '#ff8066',
                    color: '#fff',
                    fontWeight: 600,
                    padding: '0 32px',
                    height: 50,
                    transition: 'background-color 0.2s ease',
                    width: '100%',
                    maxWidth: 320,
                  }}
                  styles={{
                    root: {
                      '&:hover': {
                        backgroundColor: '#c34a36',
                      },
                    },
                  }}
                >
                  Рассчитать стоимость
                </Button>
                <Text size="sm" c="dimmed" mt="xs">
                  за 60 секунд
                </Text>
              </Box>
            </Box>
          </Grid.Col>

          {/* ЛЕВАЯ КОЛОНКА (КАРТА) */}
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 2, md: 1 }}>
            <Box style={{ position: 'relative', textAlign: 'center', mt: { base: 'xl', md: 0 } }}>
              {/* Обертка для карты */}
              <Box style={{ position: 'relative', maxWidth: 400, margin: '0 auto' }}>
                <Image
                  src="/images/map.jpg"
                  alt="Карта объектов"
                  style={{
                    borderRadius: '12px',
                    border: '1px solid #eee',
                    width: '100%',
                  }}
                />

                {/* 18 иконок локаций */}
                {locationPins.map((pin, index) => (
                  <ThemeIcon
                    key={index}
                    // size={24}
                    radius="xl"
                    variant="filled"
                    style={{
                      position: 'absolute',
                      top: pin.top,
                      left: pin.left,
                      backgroundColor: '#ff8066',
                      color: '#fff',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                      border: '2px solid #fff',
                      transform: 'translate(-50%, -50%)', // Центрируем иконку по координатам
                      zIndex: 2,
                    }}
                  >
                    <IconMapPin size={14} />
                  </ThemeIcon>
                ))}

                {/* Цифра поверх карты по центру с блюром */}
                <Box
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.6)', // Полупрозрачный белый
                    backdropFilter: 'blur(1px)', // Эффект размытия
                    WebkitBackdropFilter: 'blur(8px)', // Для Safari
                    padding: '20px',
                    borderRadius: '50%',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    width: '120px',
                    height: '120px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 3, // Выше иконок
                  }}
                >
                  <Text
                    style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, color: '#242424' }}
                  >
                    35
                  </Text>
                </Box>
              </Box>

              {/* Текст под картой */}
              <Box ta="center" mt="md">
                <Title
                  order={2}
                  style={{ fontSize: '1.4rem', fontWeight: 800, lineHeight: 1.3, color: '#fff' }}
                >
                  35 объектов в Сочи, Адлере
                  <br /> и Красной Поляне
                </Title>
                <Text size="md" c="dimmed" mt="xs" fw={500}>
                  ремонтируем прямо сейчас
                </Text>
              </Box>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  )
}
