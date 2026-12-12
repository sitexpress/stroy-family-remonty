import React, { useEffect, useState } from 'react';
import { Scene } from '@gfazioli/mantine-scene';
import { IconArrowLeft, IconArrowRight, IconCheck, IconPhone } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  Text,
  Button,
  Box,
  Progress,
  Group,
  SimpleGrid,
  Paper,
  Slider,
  NumberInput,
  TextInput,
  rem,
  ThemeIcon,
  Flex,
} from '@mantine/core';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps';

const steps = [
  {
    id: 1,
    title: 'Где планируете устанавливать потолок?',
    options: ['Дом', 'Квартира', 'Коммерческое помещение'],
  },
  {
    id: 2,
    title: 'В каком типе помещения?',
    options: ['Гостиная', 'Кухня', 'Ванная', 'Все варианты'],
  },
  {
    id: 3,
    title: 'Есть ли дизайн-проект?',
    options: ['Да', 'Нет'],
  },
  {
    id: 4,
    title: 'Какой тип потолков вы хотите?',
    options: ['Классические', 'Парящие', 'Теневые', 'Все варианты'],
  },
  { id: 5, title: 'Какая примерная площадь потолков?', type: 'area' },
  {
    id: 6,
    title: 'Количество помещений?',
    type: 'rooms', // Специальный тип для ввода числа
  },
  {
    id: 7,
    title: 'Какое освещение вы рассматриваете?',
    options: ['Трековые', 'Точечные', 'Световые линии', 'Установка люстры', 'Все варианты'],
  },
];

// Примерные цены за м² для разных типов потолков (в рублях)
const priceRanges: Record<string, [number, number]> = {
  Классические: [1200, 1800],
  Парящие: [2500, 3500],
  Теневые: [3000, 4500],
  'Все варианты': [2000, 3000], // Усредненная цена
};

export function CeilingCalculator() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<number, any>>({});
  const [area, setArea] = useState<number>(25);
  const [rooms, setRooms] = useState<number>(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSelect = (stepId: number, value: string) => {
    setFormData((prev) => ({ ...prev, [stepId]: value }));
    setTimeout(() => handleNext(), 300);
  };

  const handleNext = () => {
    if (step < steps.length) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setStep(0);
    setFormData({});
    setArea(25);
    setRooms(1);
  };

  const calculateBudget = () => {
    const ceilingType = formData[4]; // Тип потолка (4-й шаг)
    if (!ceilingType || !priceRanges[ceilingType]) {
      return null;
    }
    const [minPrice, maxPrice] = priceRanges[ceilingType];
    return {
      min: minPrice * area,
      max: maxPrice * area,
    };
  };

  const budget = calculateBudget();
  const formatMoney = (val: number) =>
    new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(val);

  const isNextDisabled = () => {
    if (step === steps.length) {
      return false;
    }
    const currentStep = steps[step];
    if (currentStep.type === 'area' || currentStep.type === 'rooms') {
      return false;
    }
    return !formData[currentStep.id];
  };

  const renderStep = () => {
    // ЭКРАН РЕЗУЛЬТАТА
    if (step === steps.length) {
      return (
        <Box ta="center" py="md">
          <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424" mb="xs">
            Предварительный расчет
          </Text>
          <Title order={2} mb="xl" c="#242424" fz={{ base: rem(28), md: rem(36) }}>
            Вилка бюджета потолков
          </Title>

          <Paper
            p="xl"
            radius="lg"
            mb="xl"
            style={{
              backgroundColor: '#fff',
              border: '1px solid #eee',
              boxShadow: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
              maxWidth: 600,
              margin: '0 auto',
            }}
          >
            <Title order={3} style={{ fontSize: rem(36), color: '#242424', fontWeight: 700 }}>
              {budget
                ? `${formatMoney(budget.min)} — ${formatMoney(budget.max)}`
                : 'Заполните данные'}
            </Title>
            <Text size="sm" c="dimmed" mt="sm" maw={400} mx="auto">
              Предварительная оценка стоимости работ без материалов. Точную смету пришлём после
              замера.
            </Text>
          </Paper>

          <Box style={{ maxWidth: 450, margin: '0 auto', textAlign: 'left' }}>
            <Text fw={600} mb="sm" c="#242424">
              Получите точную смету с раскладкой по этапам
            </Text>
            <TextInput
              placeholder="+7 (___) ___-__-__"
              size="lg"
              mb="md"
              leftSection={<IconPhone size={20} color="#888" />}
              styles={{
                input: {
                  backgroundColor: '#fff',
                  borderColor: '#ddd',
                  color: '#000',
                  height: 60,
                  borderRadius: 8,
                  fontSize: 16,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  '&:focus': {
                    borderColor: '#ff8066',
                    boxShadow: '0 0 0 2px rgba(255, 128, 102, 0.2)',
                  },
                },
              }}
            />
            <Button
              fullWidth
              radius="xl"
              size="lg"
              style={{
                backgroundColor: '#242424',
                color: '#fff',
                height: 60,
                fontWeight: 500,
                fontSize: rem(16),
                position: 'relative',
                paddingRight: rem(64),
                transition: 'background-color 0.2s, transform 0.1s',
                boxShadow: '0 8px 24px rgba(36, 36, 36, 0.2)',
                '&:active': { transform: 'scale(0.98)' },
              }}
              styles={{ root: { '&:hover': { backgroundColor: '#2A281E' } } }}
            >
              Узнать точную стоимость
              <Box
                style={{
                  position: 'absolute',
                  right: rem(8),
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: rem(44),
                  height: rem(44),
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
              >
                <IconArrowRight size={20} color="#3B382B" stroke={2} />
              </Box>
            </Button>

            <Button
              variant="subtle"
              color="gray"
              mt="xl"
              onClick={handleReset}
              fullWidth
              style={{ color: '#666' }}
            >
              Начать сначала
            </Button>
          </Box>
        </Box>
      );
    }

    const currentStep = steps[step];
    const currentValue = formData[currentStep.id];

    return (
      <Box>
        <Title order={3} mb="xl" c="#242424" style={{ fontSize: rem(24), fontWeight: 700 }}>
          {currentStep.title}
        </Title>

        {/* ШАГ 5: Площадь */}
        {currentStep.type === 'area' && (
          <Box py="md">
            <NumberInput
              value={area}
              onChange={(val) => setArea(Number(val) || 0)}
              min={10}
              max={500}
              size="xl"
              rightSection={
                <Text size="md" c="dimmed" pr="md">
                  м²
                </Text>
              }
              styles={{
                input: {
                  textAlign: 'center',
                  fontSize: 32,
                  height: 80,
                  fontWeight: 700,
                  borderRadius: 8,
                  borderColor: '#ddd',
                  color: '#242424',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  '&:focus': {
                    borderColor: '#ff8066',
                    boxShadow: '0 0 0 2px rgba(255, 128, 102, 0.2)',
                  },
                },
                section: { width: 60 },
              }}
              mb="xl"
            />
            <Slider
              value={area}
              onChange={setArea}
              min={10}
              max={500}
              step={5}
              color="#ff8066"
              size="lg"
              marks={[
                { value: 10, label: '10' },
                { value: 500, label: '500' },
              ]}
              styles={{
                thumb: {
                  borderColor: '#ff8066',
                  backgroundColor: '#fff',
                  borderWidth: 3,
                  boxShadow: '0 2px 8px rgba(255, 128, 102, 0.3)',
                },
                track: { backgroundColor: '#e0e0e0' },
                markLabel: { color: '#242424', fontWeight: 500 },
              }}
            />
          </Box>
        )}

        {/* ШАГ 6: Количество помещений */}
        {currentStep.type === 'rooms' && (
          <Box py="md" ta="center">
            <NumberInput
              value={rooms}
              onChange={(val) => setRooms(Number(val) || 0)}
              min={1}
              max={20}
              size="xl"
              styles={{
                input: {
                  textAlign: 'center',
                  fontSize: 32,
                  height: 80,
                  fontWeight: 700,
                  borderRadius: 8,
                  borderColor: '#ddd',
                  color: '#242424',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  '&:focus': {
                    borderColor: '#ff8066',
                    boxShadow: '0 0 0 2px rgba(255, 128, 102, 0.2)',
                  },
                },
              }}
              mb="md"
            />
            <Text c="dimmed" size="sm">
              Укажите количество помещений, где планируется установка
            </Text>
          </Box>
        )}

        {/* ШАГИ С ВАРИАНТАМИ ОТВЕТОВ */}
        {currentStep.options && (
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            {currentStep.options.map((opt) => (
              <Paper
                key={opt}
                p="lg"
                radius="lg"
                onClick={() => handleSelect(currentStep.id, opt)}
                style={{
                  cursor: 'pointer',
                  border: currentValue === opt ? '2px solid #ff8066' : '1px solid #eee',
                  backgroundColor: currentValue === opt ? 'rgba(255, 128, 102, 0.05)' : '#fff',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  minHeight: 70,
                  boxShadow:
                    currentValue === opt
                      ? '0 8px 24px -8px rgba(255, 128, 102, 0.3)'
                      : '0 4px 12px rgba(0,0,0,0.03)',
                  transform: currentValue === opt ? 'translateY(-2px)' : 'none',
                  '&:hover': {
                    boxShadow:
                      currentValue === opt
                        ? '0 8px 24px -8px rgba(255, 128, 102, 0.3)'
                        : '0 8px 24px -8px rgba(0,0,0,0.1)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <Text
                  fw={currentValue === opt ? 700 : 500}
                  c={currentValue === opt ? '#242424' : '#666'}
                  size="md"
                >
                  {opt}
                </Text>
                {currentValue === opt && (
                  <ThemeIcon color="#ff8066" radius="xl">
                    <IconCheck size={14} stroke={3} />
                  </ThemeIcon>
                )}
              </Paper>
            ))}
          </SimpleGrid>
        )}
      </Box>
    );
  };

  return (
    <Box
      py={{ base: 120, md: 120 }}
      style={{
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e3d8d8 100%)',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      <Scene>
        <Scene.Glow
          color="#ff8066"
          size={300}
          blur={20}
          opacity={0.6}
          top="20%"
          left="10%"
          animate
          animationType="pulse"
        />
        <Scene.Noise opacity={0.3} />
        <Scene.DotGrid color="gray" opacity={0.8} spacing={24} />
      </Scene>

      <Container size="md" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal delay={0.1}>
          <Flex justify="center" mb="xl">
            <Button
              variant="default"
              radius="xl"
              onClick={() => navigate('/')}
              leftSection={<IconArrowLeft size={18} />}
              style={{
                backgroundColor: '#fff',
                borderColor: '#eee',
                color: '#242424',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                transition: 'all 0.2s',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transform: 'translateY(-1px)',
                },
              }}
            >
              На главную
            </Button>
          </Flex>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <Box ta="center" mb={60}>
            <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424" mb="xs">
              Оценка стоимости
            </Text>
            <Title
              order={2}
              c="#242424"
              fz={{ base: rem(32), md: rem(42) }}
              fw={700}
              lh={1.2}
              style={{
                wordBreak: 'break-word',
                fontFamily: "'Nautilus', cursive",
              }}
            >
              Рассчитайте бюджет натяжных потолков
            </Title>
            <Text c="#242424" maw={600} mx="auto" mt="md" fz="lg" lh={1.6}>
              Ответьте на несколько вопросов, и мы покажем примерную стоимость работ. Точную смету
              пришлём после замера.
            </Text>
          </Box>
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <Paper
            p={{ base: 'lg', md: 'xl' }}
            radius="xl"
            style={{
              background:
                'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(250, 245, 245, 0.9) 100%)',
              backdropFilter: 'blur(1px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              boxShadow: '0 24px 64px -12px rgba(16, 24, 40, 0.2)',
              maxWidth: 800,
              margin: '0 auto',
            }}
          >
            {step < steps.length && (
              <Box mb="xl">
                <Group justify="space-between" mb="xs">
                  <Text
                    size="sm"
                    fw={600}
                    c="#242424"
                    style={{ letterSpacing: '0.05em', textTransform: 'uppercase' }}
                  >
                    ШАГ {step + 1} ИЗ {steps.length}
                  </Text>
                  <Text size="sm" c="dimmed" fw={500}>
                    ~1 минута до результата
                  </Text>
                </Group>
                <Progress
                  value={(step / steps.length) * 100}
                  size="md"
                  radius="xl"
                  styles={{ root: { backgroundColor: '#ff8066' } }}
                />
              </Box>
            )}

            {renderStep()}

            {step < steps.length && (
              <Group
                justify="space-between"
                mt="xl"
                pt="xl"
                style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}
              >
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={step === 0}
                  leftSection={<IconArrowLeft size={18} />}
                  radius="xl"
                  size="md"
                  style={{
                    height: 48,
                    padding: '0 28px',
                    borderColor: '#ddd',
                    color: '#242424',
                    transition: 'all 0.2s',
                    '&:hover': { backgroundColor: '#f8f9fa' },
                  }}
                >
                  Назад
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={isNextDisabled()}
                  rightSection={<IconArrowRight size={18} />}
                  radius="xl"
                  size="md"
                  style={{
                    backgroundColor: isNextDisabled() ? '#e0e0e0' : '#242424',
                    color: isNextDisabled() ? '#888' : '#fff',
                    height: 48,
                    padding: '0 28px',
                    cursor: isNextDisabled() ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: isNextDisabled() ? 'none' : '0 8px 24px rgba(36, 36, 36, 0.15)',
                  }}
                  styles={{
                    root: {
                      '&:hover': {
                        backgroundColor: isNextDisabled() ? '#e0e0e0' : '#2A281E',
                        transform: isNextDisabled() ? 'none' : 'translateY(-1px)',
                        boxShadow: isNextDisabled() ? 'none' : '0 12px 28px rgba(36, 36, 36, 0.2)',
                      },
                    },
                  }}
                >
                  Далее
                </Button>
              </Group>
            )}
          </Paper>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
