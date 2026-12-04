import '@mantine/carousel/styles.css'

import { useRef, useState } from 'react'
import {
  Container,
  Title,
  Text,
  Grid,
  Select,
  NumberInput,
  Button,
  Paper,
  Box,
  Checkbox,
  Anchor,
  TextInput,
  Image,
  List,
  ThemeIcon,
  Progress,
  Group,
  SimpleGrid,
  ScrollArea,
  Slider,
} from '@mantine/core'
import { Carousel } from '@mantine/carousel'
import Autoplay from 'embla-carousel-autoplay'
import { IconCheck, IconArrowLeft, IconArrowRight } from '@tabler/icons-react'

// --- Данные ---
const featuresList = [
  'Работа под ключ: чистый ремонт, без повреждений.',
  'Сдаём в срок: быстро, качественно, без задержек.',
  'Ремонт квартир без задержек и переплат.',
  'Бесплатный выезд замерщика для точных расчетов.',
  'Производство и установка мебели на заказ (индивидуальный дизайн).',
  'Подбор и закупка строительных материалов.',
  'Трековое магнитное освещение (все новинки).',
  'Профессиональный клининг после завершения монтажа.',
]

// Группируем преимущества по 2 штуки
const groupedFeatures = [
  [featuresList[0], featuresList[1]],
  [featuresList[2], featuresList[3]],
  [featuresList[4], featuresList[5]],
  [featuresList[6], featuresList[7]],
]

const slides = [
  {
    title: 'Дизайнерский ремонт квартир под ключ в Сочи',
    price: 'от 14 000 руб. за кв. м.',
    features: groupedFeatures[0],
  },
  {
    title: 'Натяжные потолки в Сочи',
    price: 'от 14 000 руб. за кв. м.',
    features: groupedFeatures[1],
  },
  {
    title: 'Качественный ремонт офисов',
    price: 'от 12 000 руб. за кв. м.',
    features: groupedFeatures[2],
  },
  {
    title: 'Отделка коммерческих помещений',
    price: 'от 15 000 руб. за кв. м.',
    features: groupedFeatures[3],
  },
]

const step1Options = [
  { value: 'living', label: 'Гостиная', img: '/images/offer/step-0/gostinaya.jpg' },
  { value: 'kitchen', label: 'Кухня', img: '/images/offer/step-0/kuhnya.jpg' },
  { value: 'bathroom', label: 'Ванная', img: '/images/offer/step-0/kvartira.jpg' },
  { value: 'all', label: 'Вся квартира', img: '/images/offer/step-0/vannaya.jpg' },
]

const step2Options = [
  { value: 'matte', label: 'Матовые', img: '/images/offer/step-1/matovy.jpg' },
  { value: 'glossy', label: 'Глянцевые', img: '/images/offer/step-1/glyanec.jpg' },
  { value: 'satin', label: 'Сатин', img: '/images/offer/step-1/satin.jpg' },
  { value: 'consult', label: 'Консультация', img: '/images/offer/step-1/konsult.jpg' },
]

const step5Options = [
  { value: 'track', label: 'Трековые', img: '/images/offer/step-4/trek.jpg' },
  { value: 'spot', label: 'Точечные', img: '/images/offer/step-4/tochechnye.jpg' },
  { value: 'lines', label: 'Световые линии', img: '/images/offer/step-4/svetovye.jpg' },
  { value: 'chandelier', label: 'Своя люстра', img: '/images/offer/step-4/lustra.jpg' },
]

export function HeroSection() {
  const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }))

  const [step, setStep] = useState(1)
  const totalSteps = 6

  const [formData, setFormData] = useState({
    room: '',
    ceilingType: '',
    area: 25,
    corners: 8,
    lighting: '',
    phone: '',
    agreed: true,
  })

  const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps))
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1))
  const updateData = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <Box>
            <Title order={5} ta="center" mb="sm" c="white" size="xs">
              1. Куда нужен потолок?
            </Title>
            <SimpleGrid cols={2} spacing={6}>
              {step1Options.map((opt) => (
                <Paper
                  key={opt.value}
                  radius="sm"
                  style={{
                    cursor: 'pointer',
                    border:
                      formData.room === opt.value ? '2px solid #ff8066' : '2px solid transparent',
                    overflow: 'hidden',
                    backgroundColor: '#222',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => updateData('room', opt.value)}
                >
                  <Image
                    src={opt.img}
                    height={60}
                    alt={opt.label}
                    fit="cover"
                    style={{ objectPosition: 'top center' }}
                  />
                  <Text ta="center" py={4} c="white" size="10px" fw={500} lineClamp={1}>
                    {opt.label}
                  </Text>
                </Paper>
              ))}
            </SimpleGrid>
          </Box>
        )
      case 2:
        return (
          <Box>
            <Title order={5} ta="center" mb="sm" c="white" size="xs">
              2. Тип потолков?
            </Title>
            <SimpleGrid cols={2} spacing={6}>
              {step2Options.map((opt) => (
                <Paper
                  key={opt.value}
                  radius="sm"
                  style={{
                    cursor: 'pointer',
                    border:
                      formData.ceilingType === opt.value
                        ? '2px solid #ff8066'
                        : '2px solid transparent',
                    overflow: 'hidden',
                    backgroundColor: '#222',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => updateData('ceilingType', opt.value)}
                >
                  <Image src={opt.img} height={40} alt={opt.label} />
                  <Text ta="center" py={4} c="white" size="10px" fw={500} lineClamp={1}>
                    {opt.label}
                  </Text>
                </Paper>
              ))}
            </SimpleGrid>
          </Box>
        )
      case 3:
        return (
          <Box ta="center">
            <Title order={5} mb="sm" c="white" size="xs">
              3. Площадь потолков?
            </Title>
            <NumberInput
              value={formData.area}
              onChange={(val) => updateData('area', val)}
              min={1}
              max={500}
              size="xs"
              styles={{ input: { textAlign: 'center', fontSize: 16, height: 36 } }}
              mb="sm"
            />
            <Slider
              value={Number(formData.area) || 0}
              onChange={(val) => updateData('area', val)}
              min={10}
              max={300}
              color="#ff8066"
              label={(val) => `${val} м²`}
            />
          </Box>
        )
      case 4:
        return (
          <Box ta="center">
            <Title order={5} mb="sm" c="white" size="xs">
              4. Кол-во углов?
            </Title>
            <NumberInput
              value={formData.corners}
              onChange={(val) => updateData('corners', val)}
              min={0}
              max={50}
              size="xs"
              styles={{ input: { textAlign: 'center', fontSize: 16, height: 36 } }}
              mb="sm"
            />
            <Text c="dimmed" size="10px">
              Зависит от сложности монтажа.
            </Text>
          </Box>
        )
      case 5:
        return (
          <Box>
            <Title order={5} ta="center" mb="sm" c="white" size="xs">
              5. Освещение?
            </Title>
            <SimpleGrid cols={2} spacing={6}>
              {step5Options.map((opt) => (
                <Paper
                  key={opt.value}
                  radius="sm"
                  style={{
                    cursor: 'pointer',
                    border:
                      formData.lighting === opt.value
                        ? '2px solid #ff8066'
                        : '2px solid transparent',
                    overflow: 'hidden',
                    backgroundColor: '#222',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => updateData('lighting', opt.value)}
                >
                  <Image src={opt.img} height={40} alt={opt.label} />
                  <Text ta="center" py={4} c="white" size="10px" fw={500} lineClamp={1}>
                    {opt.label}
                  </Text>
                </Paper>
              ))}
            </SimpleGrid>
          </Box>
        )
      case 6:
        return (
          <Box>
            <Title order={5} ta="center" mb="sm" c="white" size="xs">
              Финальный шаг
            </Title>
            <TextInput
              placeholder="+7 (___) ___-__-__"
              size="xs"
              mb="sm"
              styles={{
                input: { backgroundColor: '#fff', color: '#000', border: 'none', height: 36 },
              }}
            />
            <Button
              fullWidth
              size="xs"
              radius="xl"
              mb="sm"
              style={{ backgroundColor: '#ff8066', color: '#fff', fontWeight: 600, height: 36 }}
              styles={{ root: { '&:hover': { backgroundColor: '#c34a36' } } }}
            >
              Узнать стоимость
            </Button>
            <Checkbox
              size="xs"
              label={
                <Text size="10px" c="gray.5">
                  Согласен с{' '}
                  <Anchor href="#" c="gray.5" style={{ textDecoration: 'underline' }}>
                    политикой
                  </Anchor>
                </Text>
              }
              styles={{
                input: {
                  borderColor: '#555',
                  backgroundColor: 'transparent',
                  '&:checked': { backgroundColor: '#ff8066', borderColor: '#ff8066' },
                },
              }}
            />
          </Box>
        )
      default:
        return null
    }
  }

  return (
    <Box
      py={{ base: 20, md: 20 }}
      style={{
        position: 'relative',
        backgroundImage:
          'url("https://cdn.prod.website-files.com/6604cf782f83fed9e52f3cb3/669833fc9c31d30c2fd659d1_WhatsApp%20Image%202023-12-06%20at%209.22.31%20AM%20(1).jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#000',
      }}
    >
      <Box
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          zIndex: 1,
        }}
      />

      <Container size="xl" style={{ position: 'relative', zIndex: 2 }}>
        <Grid align="center">
          {/* ЛЕВАЯ КОЛОНКА */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box>
              <Box mb="md" ta={{ base: 'center', md: 'left' }}>
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  w={{ base: 120, md: 180 }}
                  mx={{ base: 'auto', md: 0 }}
                  style={{ filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.5))' }}
                />
              </Box>

              {/* СЛАЙДЕР: Заголовок, Цена и Список */}
              <Carousel
                withControls={false}
                withIndicators={false}
                // loop
                plugins={[autoplay.current]}
                draggable={false} // Отключаем свайп, чтобы не было эффекта "уезжания"
                styles={{
                  root: { minHeight: '260px' }, // Фиксируем высоту, чтобы избежать прыжков
                  viewport: { overflow: 'hidden' },
                }}
                slideSize="100%"
              >
                {slides.map((slide, index) => (
                  <Carousel.Slide key={index}>
                    <Box
                      style={{
                        // Анимация плавного появления
                        animation: 'fadeIn 0.8s ease-in-out',
                      }}
                    >
                      {/* Внедряем CSS-анимацию */}
                      <style>{`
                        @keyframes fadeIn {
                          from { opacity: 0; }
                          to { opacity: 1; }
                        }
                      `}</style>

                      <Title
                        order={1}
                        size={24}
                        lh={1.1}
                        mb="xs"
                        c="white"
                        ta={{ base: 'center', md: 'left' }}
                        style={{ textTransform: 'uppercase' }}
                      >
                        {slide.title}
                      </Title>

                      <Text
                        size="lg"
                        fw={500}
                        c="#ff8066"
                        ta={{ base: 'center', md: 'left' }}
                        mb="md"
                      >
                        {slide.price}
                      </Text>

                      {/* Список преимуществ (по 2 штуки) */}
                      <List
                        center
                        icon={
                          <ThemeIcon color="#ff8066"  radius="xl">
                            <IconCheck size={10} stroke={3} />
                          </ThemeIcon>
                        }
                        styles={{ item: { color: '#ccc' } }}
                      >
                        {slide.features.map((feature, i) => (
                          <List.Item key={i}>{feature}</List.Item>
                        ))}
                      </List>
                    </Box>
                  </Carousel.Slide>
                ))}
              </Carousel>
            </Box>
          </Grid.Col>

          {/* ПРАВАЯ КОЛОНКА */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box style={{ maxWidth: 460, margin: '0 auto' }}>
              {/* КАЛЬКУЛЯТОР 1 */}
              <Paper
                shadow="md"
                p="sm"
                radius="md"
                h={320}
                style={{
                  backgroundColor: 'rgba(30, 30, 30, 0.85)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  marginBottom: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Text fw={600} size="md " mb={12} c="white" ta="center">
                    Расчет стоимости ремонта
                  </Text>
                  <Grid>
                    <Grid.Col span={6}>
                      <Select
                        label="Тип помещения"
                        placeholder="Квартира"
                        data={['Квартира', 'Дом', 'Офис']}
                        size="xs"
                        styles={{
                          label: { color: '#ccc', marginBottom: 2, fontSize: 11 },
                          input: {
                            backgroundColor: 'transparent',
                            color: '#fff',
                            borderColor: '#444',
                            height: 36,
                          },
                          dropdown: { backgroundColor: '#222', borderColor: '#444' },
                          option: { color: '#fff', '&[data-hovered]': { backgroundColor: '#333' } },
                        }}
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Select
                        label="Вид ремонта"
                        placeholder="Дизайнерский"
                        data={['Капитальный', 'Косметический', 'Дизайнерский']}
                        size="xs"
                        styles={{
                          label: { color: '#ccc', marginBottom: 2, fontSize: 11 },
                          input: {
                            backgroundColor: 'transparent',
                            color: '#fff',
                            borderColor: '#444',
                            height: 36,
                          },
                          dropdown: { backgroundColor: '#222', borderColor: '#444' },
                          option: { color: '#fff', '&[data-hovered]': { backgroundColor: '#333' } },
                        }}
                      />
                    </Grid.Col>
                    <Grid.Col span={12}>
                      <NumberInput
                        label="Площадь помещения"
                        placeholder="Например, 76"
                        min={1}
                        size="xs"
                        rightSection={
                          <Text size="xs" c="dimmed">
                            м²
                          </Text>
                        }
                        styles={{
                          label: { color: '#ccc', marginBottom: 2, fontSize: 11 },
                          input: {
                            backgroundColor: 'transparent',
                            color: '#fff',
                            borderColor: '#444',
                            height: 36,
                          },
                        }}
                      />
                    </Grid.Col>
                  </Grid>
                  <TextInput
                    placeholder="+7 (___) ___-__-__"
                    size="xs"
                    mt="sm"
                    mb="sm"
                    styles={{
                      input: {
                        backgroundColor: '#fff',
                        color: '#000',
                        border: 'none',
                        height: 36,
                        '&:focus': { outline: 'none', boxShadow: 'none' },
                      },
                    }}
                  />
                  <Button
                    fullWidth
                    size="xs"
                    radius="xl"
                    style={{
                      backgroundColor: '#ff8066',
                      color: '#fff',
                      fontWeight: 600,
                      height: 36,
                    }}
                    styles={{ root: { '&:hover': { backgroundColor: '#c34a36' } } }}
                  >
                    Узнать стоимость
                  </Button>
                </Box>
                <Checkbox
                  mt="sm"
                  size="xs"
                  label={
                    <Text size="10px" c="gray.5">
                      Я согласен с{' '}
                      <Anchor href="#" c="gray.5" style={{ textDecoration: 'underline' }}>
                        политикой обработки данных
                      </Anchor>
                    </Text>
                  }
                  styles={{
                    input: {
                      borderColor: '#555',
                      backgroundColor: 'transparent',
                      '&:checked': { backgroundColor: '#ff8066', borderColor: '#ff8066' },
                    },
                  }}
                />
              </Paper>

              {/* КАЛЬКУЛЯТОР 2 */}
              <Paper
                shadow="md"
                p="sm"
                radius="md"
                h={280}
                style={{
                  backgroundColor: 'rgba(30, 30, 30, 0.85)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Text fw={600} size="md" mb={8} c="white" ta="center">
                  Расчет натяжных потолков
                </Text>
                {step > 1 && (
                  <Box mb={8}>
                    <Progress
                      value={((step - 1) / (totalSteps - 1)) * 100}
                      color="#ff8066"
                      size="xs"
                      radius="xl"
                    />
                  </Box>
                )}

                <Box style={{ flexGrow: 1, overflow: 'hidden' }}>
                  <ScrollArea h="100%" offsetScrollbars scrollbarSize={4} type="hover">
                    <Box pr="xs">{renderStepContent()}</Box>
                  </ScrollArea>
                </Box>

                <Group justify="space-between" mt="sm">
                  <Button
                    variant="default"
                    radius="xl"
                    size="xs"
                    onClick={handleBack}
                    disabled={step === 1}
                    style={{
                      backgroundColor: step === 1 ? 'transparent' : '#333',
                      color: step === 1 ? '#555' : '#fff',
                      border: 'none',
                      height: 30,
                    }}
                    leftSection={<IconArrowLeft size={12} />}
                  >
                    Назад
                  </Button>
                  <Button
                    radius="xl"
                    size="xs"
                    onClick={handleNext}
                    disabled={step === totalSteps}
                    style={{
                      backgroundColor: step === totalSteps ? 'transparent' : '#ff8066',
                      color: step === totalSteps ? '#555' : '#fff',
                      fontWeight: 600,
                      height: 30,
                    }}
                    rightSection={step !== totalSteps && <IconArrowRight size={12} />}
                  >
                    Далее
                  </Button>
                </Group>
              </Paper>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  )
}
