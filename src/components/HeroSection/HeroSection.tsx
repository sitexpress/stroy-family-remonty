

// import '@mantine/carousel/styles.css'

// import { useRef, useState } from 'react'
// import {
//   Container,
//   Title,
//   Text,
//   Grid,
//   Select,
//   NumberInput,
//   Button,
//   Paper,
//   Box,
//   Checkbox,
//   Anchor,
//   TextInput,
//   Image,
//   List,
//   ThemeIcon,
//   Progress,
//   Group,
//   SimpleGrid,
//   ScrollArea,
//   Slider,
// } from '@mantine/core'
// import { Carousel } from '@mantine/carousel'
// import Autoplay from 'embla-carousel-autoplay'
// import { IconCheck, IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
// import { motion, useScroll, useTransform } from 'motion/react'

// // --- Данные ---
// const featuresList = [
//   'Работа под ключ: чистый ремонт, без повреждений.',
//   'Сдаём в срок: быстро, качественно, без задержек.',
//   'Ремонт квартир без задержек и переплат.',
//   'Бесплатный выезд замерщика для точных расчетов.',
//   'Производство и установка мебели на заказ (индивидуальный дизайн).',
//   'Подбор и закупка строительных материалов.',
//   'Трековое магнитное освещение (все новинки).',
//   'Профессиональный клининг после завершения монтажа.',
// ]

// const groupedFeatures = [
//   [featuresList[0], featuresList[1]],
//   [featuresList[2], featuresList[3]],
//   [featuresList[4], featuresList[5]],
//   [featuresList[6], featuresList[7]],
// ]

// const slides = [
//   {
//     title: 'Дизайнерский ремонт квартир под ключ в Сочи',
//     price: 'от 14 000 руб. за кв. м.',
//     features: groupedFeatures[0],
//   },
//   {
//     title: 'Натяжные потолки в Сочи',
//     price: 'от 14 000 руб. за кв. м.',
//     features: groupedFeatures[1],
//   },
//   {
//     title: 'Качественный ремонт офисов',
//     price: 'от 12 000 руб. за кв. м.',
//     features: groupedFeatures[2],
//   },
//   {
//     title: 'Отделка коммерческих помещений',
//     price: 'от 15 000 руб. за кв. м.',
//     features: groupedFeatures[3],
//   },
// ]

// const step1Options = [
//   { value: 'living', label: 'Гостиная', img: '/images/offer/step-0/gostinaya.jpg' },
//   { value: 'kitchen', label: 'Кухня', img: '/images/offer/step-0/kuhnya.jpg' },
//   { value: 'bathroom', label: 'Ванная', img: '/images/offer/step-0/kvartira.jpg' },
//   { value: 'all', label: 'Вся квартира', img: '/images/offer/step-0/vannaya.jpg' },
// ]

// const step2Options = [
//   { value: 'matte', label: 'Матовые', img: '/images/offer/step-1/matovy.jpg' },
//   { value: 'glossy', label: 'Глянцевые', img: '/images/offer/step-1/glyanec.jpg' },
//   { value: 'satin', label: 'Сатин', img: '/images/offer/step-1/satin.jpg' },
//   { value: 'consult', label: 'Консультация', img: '/images/offer/step-1/konsult.jpg' },
// ]

// const step5Options = [
//   { value: 'track', label: 'Трековые', img: '/images/offer/step-4/trek.jpg' },
//   { value: 'spot', label: 'Точечные', img: '/images/offer/step-4/tochechnye.jpg' },
//   { value: 'lines', label: 'Световые линии', img: '/images/offer/step-4/svetovye.jpg' },
//   { value: 'chandelier', label: 'Своя люстра', img: '/images/offer/step-4/lustra.jpg' },
// ]

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
// }

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
// }

// export function HeroSection() {
//   const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }))

//   // --- Настройка параллакса при прокрутке ---
//   const sectionRef = useRef(null)
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ['start start', 'end start'], // Анимация от начала секции до её конца
//   })

//   // Коэффициенты движения слоев
//   const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']) // Фон двигается вниз (медленнее скролла)
//   const yText = useTransform(scrollYProgress, [0, 1], [0, 150]) // Текст двигается вниз
//   const yForms = useTransform(scrollYProgress, [0, 1], [0, 80]) // Формы двигаются вниз медленнее

//   const [step, setStep] = useState(1)
//   const totalSteps = 6

//   const [formData, setFormData] = useState({
//     room: '',
//     ceilingType: '',
//     area: 25,
//     corners: 8,
//     lighting: '',
//     phone: '',
//     agreed: true,
//   })

//   const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps))
//   const handleBack = () => setStep((prev) => Math.max(prev - 1, 1))
//   const updateData = (key: string, value: any) => {
//     setFormData((prev) => ({ ...prev, [key]: value }))
//   }

//   const renderStepContent = () => {
//     switch (step) {
//       case 1:
//         return (
//           <Box>
//             <Title order={5} ta="center" mb="sm" c="white" size="xs">
//               1. Куда нужен потолок?
//             </Title>
//             <SimpleGrid cols={2} spacing={6}>
//               {step1Options.map((opt) => (
//                 <Paper
//                   key={opt.value}
//                   radius="sm"
//                   style={{
//                     cursor: 'pointer',
//                     border:
//                       formData.room === opt.value ? '2px solid #ff8066' : '2px solid transparent',
//                     overflow: 'hidden',
//                     backgroundColor: '#222',
//                     transition: 'all 0.2s',
//                   }}
//                   onClick={() => updateData('room', opt.value)}
//                 >
//                   <Image
//                     src={opt.img}
//                     height={60}
//                     alt={opt.label}
//                     fit="cover"
//                     style={{ objectPosition: 'top center' }}
//                   />
//                   <Text ta="center" py={4} c="white" size="10px" fw={500} lineClamp={1}>
//                     {opt.label}
//                   </Text>
//                 </Paper>
//               ))}
//             </SimpleGrid>
//           </Box>
//         )
//       case 2:
//         return (
//           <Box>
//             <Title order={5} ta="center" mb="sm" c="white" size="xs">
//               2. Тип потолков?
//             </Title>
//             <SimpleGrid cols={2} spacing={6}>
//               {step2Options.map((opt) => (
//                 <Paper
//                   key={opt.value}
//                   radius="sm"
//                   style={{
//                     cursor: 'pointer',
//                     border:
//                       formData.ceilingType === opt.value
//                         ? '2px solid #ff8066'
//                         : '2px solid transparent',
//                     overflow: 'hidden',
//                     backgroundColor: '#222',
//                     transition: 'all 0.2s',
//                   }}
//                   onClick={() => updateData('ceilingType', opt.value)}
//                 >
//                   <Image src={opt.img} height={40} alt={opt.label} />
//                   <Text ta="center" py={4} c="white" size="10px" fw={500} lineClamp={1}>
//                     {opt.label}
//                   </Text>
//                 </Paper>
//               ))}
//             </SimpleGrid>
//           </Box>
//         )
//       case 3:
//         return (
//           <Box ta="center">
//             <Title order={5} mb="sm" c="white" size="xs">
//               3. Площадь потолков?
//             </Title>
//             <NumberInput
//               value={formData.area}
//               onChange={(val) => updateData('area', val)}
//               min={1}
//               max={500}
//               size="xs"
//               styles={{ input: { textAlign: 'center', fontSize: 16, height: 36 } }}
//               mb="sm"
//             />
//             <Slider
//               value={Number(formData.area) || 0}
//               onChange={(val) => updateData('area', val)}
//               min={10}
//               max={300}
//               color="#ff8066"
//               label={(val) => `${val} м²`}
//             />
//           </Box>
//         )
//       case 4:
//         return (
//           <Box ta="center">
//             <Title order={5} mb="sm" c="white" size="xs">
//               4. Кол-во углов?
//             </Title>
//             <NumberInput
//               value={formData.corners}
//               onChange={(val) => updateData('corners', val)}
//               min={0}
//               max={50}
//               size="xs"
//               styles={{ input: { textAlign: 'center', fontSize: 16, height: 36 } }}
//               mb="sm"
//             />
//             <Text c="dimmed" size="10px">
//               Зависит от сложности монтажа.
//             </Text>
//           </Box>
//         )
//       case 5:
//         return (
//           <Box>
//             <Title order={5} ta="center" mb="sm" c="white" size="xs">
//               5. Освещение?
//             </Title>
//             <SimpleGrid cols={2} spacing={6}>
//               {step5Options.map((opt) => (
//                 <Paper
//                   key={opt.value}
//                   radius="sm"
//                   style={{
//                     cursor: 'pointer',
//                     border:
//                       formData.lighting === opt.value
//                         ? '2px solid #ff8066'
//                         : '2px solid transparent',
//                     overflow: 'hidden',
//                     backgroundColor: '#222',
//                     transition: 'all 0.2s',
//                   }}
//                   onClick={() => updateData('lighting', opt.value)}
//                 >
//                   <Image src={opt.img} height={40} alt={opt.label} />
//                   <Text ta="center" py={4} c="white" size="10px" fw={500} lineClamp={1}>
//                     {opt.label}
//                   </Text>
//                 </Paper>
//               ))}
//             </SimpleGrid>
//           </Box>
//         )
//       case 6:
//         return (
//           <Box>
//             <Title order={5} ta="center" mb="sm" c="white" size="xs">
//               Финальный шаг
//             </Title>
//             <TextInput
//               placeholder="+7 (___) ___-__-__"
//               size="xs"
//               mb="sm"
//               styles={{
//                 input: { backgroundColor: '#fff', color: '#000', border: 'none', height: 36 },
//               }}
//             />
//             <Button
//               variant="outline"
//               fullWidth
//               size="xs"
//               radius="md"
//               mb="sm"
//               style={{ border: '1px solid #ff8066', color: '#fff', fontWeight: 600, height: 36 }}
//               styles={{ root: { '&:hover': { backgroundColor: '#c34a36' } } }}
//             >
//               Узнать стоимость
//             </Button>
//             <Checkbox
//               size="xs"
//               label={
//                 <Text size="10px" c="gray.5">
//                   Согласен с{' '}
//                   <Anchor href="#" c="gray.5" style={{ textDecoration: 'underline' }}>
//                     политикой
//                   </Anchor>
//                 </Text>
//               }
//               styles={{
//                 input: {
//                   borderColor: '#555',
//                   backgroundColor: 'transparent',
//                   '&:checked': { backgroundColor: '#ff8066', borderColor: '#ff8066' },
//                 },
//               }}
//             />
//           </Box>
//         )
//       default:
//         return null
//     }
//   }

//   return (
//     <Box
//       ref={sectionRef}
//       py={{ base: 20, md: 20 }}
//       pb={60}
//       style={{
//         position: 'relative',
//         overflow: 'hidden', // Обрезаем края
//       }}
//     >
//       {/* 1. ФОН С ПАРАЛЛАКСОМ */}
//       <motion.div
//         style={{
//           position: 'absolute',
//           top: -100, // Смещаем вверх, чтобы дать запас для скролла
//           left: 0,
//           right: 0,
//           height: 'calc(100% + 200px)', // Высота больше секции
//           backgroundImage: 'url("/images/hero2.jpg")',
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           zIndex: 0,
//           y: yBg, // Применяем параллакс
//         }}
//       />

//       {/* 2. Затемнение */}
//       <Box
//         style={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           zIndex: 1,
//         }}
//       />

//       {/* 3. БЛЮР (Десктоп) */}
//       <Box
//         visibleFrom="md"
//         style={{
//           position: 'absolute',
//           top: 0,
//           right: 0,
//           bottom: 0,
//           width: '50%',
//           filter: 'brightness(0.9)',
//           backdropFilter: 'blur(3px)',
//           zIndex: 1,
//         }}
//       />

//       {/* 4. БЛЮР (Мобилки) */}
//       <Box
//         hiddenFrom="md"
//         style={{
//           position: 'absolute',
//           bottom: 0,
//           left: 0,
//           right: 0,
//           height: '80%',
//           filter: 'brightness(0.9)',
//           backdropFilter: 'blur(3px)',
//           zIndex: 1,
//         }}
//       />

//       <Container size="xl" style={{ position: 'relative', zIndex: 2 }}>
//         <Grid align="center">
//           {/* ЛЕВАЯ КОЛОНКА (Текст) */}
//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <motion.div style={{ y: yText }}>
//               <Box>
//                 <Box mb="md" ta={{ base: 'center', md: 'left' }}>
//                   <Image
//                     src="/images/logo.png"
//                     alt="Logo"
//                     w={{ base: 120, md: 180 }}
//                     mx={{ base: 'auto', md: 0 }}
//                     style={{ filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.5))' }}
//                   />
//                 </Box>

//                 <Carousel
//                   withControls={false}
//                   withIndicators={false}
//                   plugins={[autoplay.current]}
//                   draggable={false}
//                   styles={{ root: { minHeight: '260px' }, viewport: { overflow: 'hidden' } }}
//                   slideSize="100%"
//                 >
//                   {slides.map((slide, index) => (
//                     <Carousel.Slide key={index}>
//                       <motion.div
//                         variants={containerVariants}
//                         initial="hidden"
//                         animate="visible"
//                         key={index}
//                       >
//                         <motion.div >
//                           <Title
//                             order={1}
//                             size={24}
//                             lh={1.1}
//                             mb="xs"
//                             c="white"
//                             ta={{ base: 'center', md: 'left' }}
//                             style={{
//                               textTransform: 'uppercase',
//                               textShadow: '0 2px 4px rgba(0,0,0,0.8)',
//                             }}
//                           >
//                             {slide.title}
//                           </Title>
//                         </motion.div>
//                         <motion.div >
//                           <Text
//                             size="lg"
//                             fw={500}
//                             c="#ff8066"
//                             ta={{ base: 'center', md: 'left' }}
//                             mb="md"
//                             style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
//                           >
//                             {slide.price}
//                           </Text>
//                         </motion.div>
//                         <motion.div >
//                           <List
//                             center
//                             icon={
//                               <ThemeIcon variant="outline" color="#ff8066" radius="xl">
//                                 <IconCheck size={10} stroke={3} />
//                               </ThemeIcon>
//                             }
//                             styles={{
//                               item: { color: '#ccc', textShadow: '0 1px 2px rgba(0,0,0,0.8)' },
//                             }}
//                           >
//                             {slide.features.map((feature, i) => (
//                               <List.Item key={i} mt="xs">
//                                 {feature}
//                               </List.Item>
//                             ))}
//                           </List>
//                         </motion.div>
//                       </motion.div>
//                     </Carousel.Slide>
//                   ))}
//                 </Carousel>
//               </Box>
//             </motion.div>
//           </Grid.Col>

//           {/* ПРАВАЯ КОЛОНКА (Формы) */}
//           <Grid.Col span={{ base: 12, md: 6 }}>
//             <motion.div style={{ y: yForms }}>
//               <Box style={{ maxWidth: 460, margin: '0 auto' }}>
//                 {/* КАЛЬКУЛЯТОР 1 */}
//                 <Paper
//                   shadow="md"
//                   p="sm"
//                   radius="md"
//                   h={320}
//                   bg="transparent"
//                   style={{
//                     backdropFilter: 'blur(150px)',
//                     border: '1px solid rgba(255,255,255,0.3)',
//                     marginBottom: 16,
//                     display: 'flex',
//                     flexDirection: 'column',
//                     justifyContent: 'space-between',
//                   }}
//                 >
//                   <Box>
//                     <Text fw={600} size="md " mb={12} c="white" ta="center">
//                       Расчет стоимости ремонта
//                     </Text>
//                     <Grid>
//                       <Grid.Col span={6}>
//                         <Select
//                           label="Тип помещения"
//                           placeholder=""
//                           data={['Квартира', 'Дом', 'Офис']}
//                           size="xs"
//                           styles={{
//                             label: { color: '#ccc', marginBottom: 2, fontSize: 11 },
//                             input: {
//                               backgroundColor: 'transparent',
//                               borderColor: 'rgba(255,255,255, 0.3)',
//                               color: 'rgba(255,255,255, 0.3)',
//                               height: 36,
//                               '&::placeholder': { color: 'rgba(255,255,255, 0.3)' },
//                             },
//                             dropdown: { backgroundColor: '#222', borderColor: '#444' },
//                             option: {
//                               color: '#fff',
//                               '&[data-hovered]': { backgroundColor: '#333' },
//                             },
//                           }}
//                         />
//                       </Grid.Col>
//                       <Grid.Col span={6}>
//                         <Select
//                           label="Вид ремонта"
//                           placeholder=""
//                           data={['Капитальный', 'Косметический', 'Дизайнерский']}
//                           size="xs"
//                           styles={{
//                             label: { color: '#ccc', marginBottom: 2, fontSize: 11 },
//                             input: {
//                               backgroundColor: 'transparent',
//                               borderColor: 'rgba(255,255,255, 0.3)',
//                               color: 'rgba(255,255,255, 0.3)',
//                               height: 36,
//                             },
//                             dropdown: { backgroundColor: '#222', borderColor: '#444' },
//                             option: {
//                               color: '#fff',
//                               '&[data-hovered]': { backgroundColor: '#333' },
//                             },
//                           }}
//                         />
//                       </Grid.Col>
//                       <Grid.Col span={12}>
//                         <NumberInput
//                           label="Площадь помещения"
//                           placeholder=""
//                           min={1}
//                           size="xs"
//                           rightSection={
//                             <Text size="xs" c="dimmed">
//                               м²
//                             </Text>
//                           }
//                           styles={{
//                             label: { color: '#ccc', marginBottom: 2, fontSize: 11 },
//                             input: {
//                               backgroundColor: 'transparent',
//                               borderColor: 'rgba(255,255,255, 0.3)',
//                               color: 'rgba(255,255,255, 0.3)',
//                               height: 36,
//                             },
//                           }}
//                         />
//                       </Grid.Col>
//                     </Grid>
//                     <TextInput
//                       placeholder="+7 (___) ___-__-__"
//                       size="xs"
//                       mt="sm"
//                       mb="sm"
//                       styles={{
//                         input: {
//                           backgroundColor: '#fff',
//                           color: '#000',
//                           border: 'none',
//                           height: 36,
//                           '&:focus': { outline: 'none', boxShadow: 'none' },
//                         },
//                       }}
//                     />
//                     <Button
//                       variant="outline"
//                       fullWidth
//                       size="xs"
//                       radius="md"
//                       style={{
//                         border: '1px solid #ff8066',
//                         color: '#fff',
//                         fontWeight: 600,
//                         height: 36,
//                       }}
//                       styles={{ root: { '&:hover': { backgroundColor: '#c34a36' } } }}
//                       className="custom-hero-btn"
//                     >
//                       Узнать стоимость
//                     </Button>
//                   </Box>
//                   <Checkbox
//                     mt="sm"
//                     size="xs"
//                     label={
//                       <Text size="10px" c="gray.5">
//                         Я согласен с{' '}
//                         <Anchor href="#" c="gray.5" style={{ textDecoration: 'underline' }}>
//                           политикой обработки данных
//                         </Anchor>
//                       </Text>
//                     }
//                     styles={{
//                       input: {
//                         borderColor: '#555',
//                         backgroundColor: 'transparent',
//                         '&:checked': { backgroundColor: '#ff8066', borderColor: '#ff8066' },
//                       },
//                     }}
//                   />
//                 </Paper>

//                 {/* КАЛЬКУЛЯТОР 2 */}
//                 <Paper
//                   bg="transparent"
//                   shadow="md"
//                   p="sm"
//                   radius="md"
//                   h={310}
//                   style={{
//                     backdropFilter: 'blur(15px)',
//                     border: '1px solid rgba(255,255,255,0.3)',
//                     display: 'flex',
//                     flexDirection: 'column',
//                   }}
//                 >
//                   <Text fw={600} size="md" mb={8} c="white" ta="center">
//                     Расчет натяжных потолков
//                   </Text>
//                   {step > 1 && (
//                     <Box mb={8}>
//                       <Progress
//                         value={((step - 1) / (totalSteps - 1)) * 100}
//                         color="#ff8066"
//                         size="xs"
//                         radius="xl"
//                       />
//                     </Box>
//                   )}
//                   <Box style={{ flexGrow: 1, overflow: 'hidden' }}>
//                     <ScrollArea h="100%" offsetScrollbars scrollbarSize={4} type="hover">
//                       <Box pr="xs">{renderStepContent()}</Box>
//                     </ScrollArea>
//                   </Box>
//                   <Group justify="space-between" mt="sm">
//                     <Button
//                       variant="default"
//                       radius="xl"
//                       size="xs"
//                       onClick={handleBack}
//                       disabled={step === 1}
//                       style={{
//                         backgroundColor: step === 1 ? 'transparent' : '#333',
//                         color: step === 1 ? '#555' : '#fff',
//                         border: 'none',
//                         height: 30,
//                       }}
//                       leftSection={<IconArrowLeft size={12} />}
//                     >
//                       Назад
//                     </Button>
//                     <Button
//                       variant="outline"
//                       radius="md"
//                       size="xs"
//                       onClick={handleNext}
//                       disabled={step === totalSteps}
//                       style={{
//                         border: step === totalSteps ? 'transparent' : '1px solid #ff8066',
//                         color: step === totalSteps ? '#555' : '#fff',
//                         fontWeight: 600,
//                         height: 30,
//                       }}
//                       rightSection={step !== totalSteps && <IconArrowRight size={12} />}
//                       className="custom-hero-btn"
//                     >
//                       Далее
//                     </Button>
//                   </Group>
//                 </Paper>
//               </Box>
//             </motion.div>
//           </Grid.Col>
//         </Grid>
//       </Container>
//     </Box>
//   )
// }

import React from 'react';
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
} from '@mantine/core';

const HeroSection = () => {
  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--mantine-color-white)',
        overflow: 'hidden', // Чтобы вырез картинки и декор не создавали скролл
      }}
    >
      {/* Основной контент */}
      <Box
        component="main"
        style={{ flex: 1, display: 'flex', alignItems: 'center' }}
        py={{ base: 'xl', lg: 0 }}
      >
        <Container size="xl" w="90%" style={{ maxWidth: rem(1200) }}>
          <SimpleGrid cols={{ base: 1, lg: 2 }} spacing={{ base: 'xl', lg: 64 }}>
            
            {/* ЛЕВАЯ ЧАСТЬ — ТЕКСТ (Осталась без изменений) */}
            <Stack gap="lg" maw={rem(560)} justify="center">
              <Text
                fz="sm"
                tt="uppercase"
                c="dimmed"
                style={{ letterSpacing: '0.2em' }}
              >
                Премиальный ремонт и отделка
              </Text>

              <Title
                order={1}
                fz={{ base: rem(36), lg: rem(48), xl: rem(56) }}
                lh={1.1}
                fw={700}
              >
                Пространства, в которые хочется возвращаться
              </Title>

              <Text fz="lg" c="dimmed" lh={1.6}>
                Комплексный ремонт квартир, домов и коммерческих помещений в
                Сочи — под ключ, с гарантией и точно в срок.
              </Text>

              {/* Бейджи преимуществ */}
              <Group gap="lg" mt="sm" wrap="wrap">
                <Group gap="xs" align="center">
                  <ThemeIcon radius="xl"  variant="light" color="gray">
                    <Text fz="sm" fw={700}>10</Text>
                  </ThemeIcon>
                  <Text fz="sm" c="dimmed">
                    Опыт более 10 лет
                  </Text>
                </Group>

                <Group gap="xs" align="center">
                  <ThemeIcon radius="xl"  variant="light" color="gray">
                    <Text fz="sm" fw={700}>₽</Text>
                  </ThemeIcon>
                  <Text fz="sm" c="dimmed">
                    Фиксированная смета
                  </Text>
                </Group>

                <Group gap="xs" align="center">
                  <ThemeIcon radius="xl"  variant="light" color="gray">
                    <Text fz="sm" fw={700}>✓</Text>
                  </ThemeIcon>
                  <Text fz="sm" c="dimmed">
                    Гарантия 2 года
                  </Text>
                </Group>
              </Group>
            </Stack>

            {/* ПРАВАЯ ЧАСТЬ — ИЗОБРАЖЕНИЕ С ВЫРЕЗОМ И КАРТОЧКАМИ */}
            <Box
              visibleFrom="lg"
              style={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: rem(550), // Чтобы контейнер не схлопывался
              }}
            >
              {/* Декоративная пунктирная дуга на фоне */}
              <Box
                style={{
                  position: 'absolute',
                  top: rem(-40),
                  right: rem(-20),
                  width: rem(300),
                  height: rem(300),
                  backgroundImage: 'radial-gradient(circle, #D0D5DD 2px, transparent 2px)',
                  backgroundSize: '20px 20px',
                  opacity: 0.5,
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />

              {/* Обертка для картинки и карточек */}
              <Box style={{ position: 'relative', width: '100%', maxWidth: rem(600) }}>
                
                {/* КАРТИНКА С ВЫРЕЗОМ */}
                <Box
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: rem(500),
                    // Вырез: огромный радиус слева-сверху и справа-снизу
                    borderRadius: '120px 24px 120px 24px', 
                    overflow: 'hidden',
                    boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
                    zIndex: 1,
                  }}
                >
                  {/* Заглушка вместо фото. Замените src на реальный URL */}
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
                    alt="Ремонт премиум класса"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </Box>

                {/* КАРТОЧКИ (Наложены поверх картинки) */}
                <Stack
                  gap="md"
                  style={{
                    position: 'absolute',
                    bottom: rem(-20),
                    left: rem(-40), // Сдвиг влево за пределы картинки
                    zIndex: 2,
                    width: rem(300),
                  }}
                >
                  {/* Карточка 1 — Гарантия */}
                  <Paper
                    shadow="lg"
                    radius="lg"
                    p="lg"
                    withBorder
                    style={{
                      transform: 'rotate(2deg)',
                      transition: 'transform 300ms ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'rotate(0deg)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'rotate(2deg)';
                    }}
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

                  {/* Карточка 2 — Опыт */}
                  <Paper
                    shadow="lg"
                    radius="lg"
                    p="lg"
                    withBorder
                    style={{
                      transform: 'rotate(-1deg)',
                      transition: 'transform 300ms ease',
                      marginLeft: rem(20), // Немного смещена вправо для «парения»
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'rotate(0deg)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'rotate(-1deg)';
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
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* Нижняя полоса (мобильная версия) */}
      <Box hiddenFrom="lg" px="md" pb="lg">
        <SimpleGrid cols={2} spacing="md">
          <Paper bg="gray.0" radius="md" p="md" withBorder={false}>
            <Stack gap={4} align="center">
              <Text fz="xl" fw={700}>
                2 года
              </Text>
              <Text fz="xs" c="dimmed">
                гарантия
              </Text>
            </Stack>
          </Paper>
          <Paper bg="gray.0" radius="md" p="md" withBorder={false}>
            <Stack gap={4} align="center">
              <Text fz="xl" fw={700}>
                10+ лет
              </Text>
              <Text fz="xs" c="dimmed">
                опыт
              </Text>
            </Stack>
          </Paper>
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default HeroSection;

