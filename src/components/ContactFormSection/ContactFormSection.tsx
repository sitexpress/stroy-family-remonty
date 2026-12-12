import { useState } from 'react';
import { Scene } from '@gfazioli/mantine-scene';
import { IconArrowRight, IconCheck } from '@tabler/icons-react';
import {
  Container,
  Title,
  Text,
  Button,
  Box,
  Group,
  TextInput,
  Select,
  NumberInput,
  Checkbox,
  rem,
  Flex,
  Loader,
  Notification,
} from '@mantine/core';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps';

export function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    objectType: '',
    area: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.objectType) {
      newErrors.objectType = 'Выберите тип объекта';
    }
    if (!formData.phone) {
      newErrors.phone = 'Введите номер телефона';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Имитация отправки на сервер
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Сброс формы через 3 секунды
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', phone: '', objectType: '', area: '' });
      }, 3000);
    }, 1500);
  };

  return (
    <Box
      py={{ base: 60, md: 100 }}
      style={{
        backgroundColor: '#e3d8d8',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Слой с анимированным фоном */}
      <Box style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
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
      </Box>
      <Container
        size="xl"
        style={{
          maxWidth: rem(1200),
          position: 'relative',
          zIndex: 1,
        }}
      >
        <ScrollReveal delay={0.1}>
          <Box
            p={{ base: 'lg', md: 'xl' }}
            style={{
              // Градиентный фон: от чистого белого к легкому теплому оттенку
              //   background:
              //     'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(250, 245, 245, 0.9) 100%)',
              //   backdropFilter: 'blur(20px)',
              //   borderRadius: '32px', // Более крупное скругление для современного вида
              //   //   border: '1px solid rgba(255, 255, 255, 0.8)',
              //   //   border: '1px solid rgba(255, 255, 255, 0.5)',
              //   // Многослойная тень для эффекта парения
              //   boxShadow:
              //     '0 24px 64px -12px rgba(16, 24, 40, 0.15), inset 0 1px 0 rgba(255,255,255,0.5)',
              //   position: 'relative',
              background:
                'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(250, 245, 245, 0.9) 100%)',
              backdropFilter: 'blur(1px)',
              WebkitBackdropFilter: 'blur(16px)',
              //   border: '1px solid rgba(255, 255, 255, 0.5)',
              boxShadow: '0 24px 64px -12px rgba(16, 24, 40, 0.2)',
              borderRadius: '32px', // Более крупное скругление для современного вида
            }}
          >
            <Flex direction="column" gap="xl">
              {/* Заголовок */}
              <Box>
                <Title
                  order={2}
                  c="#242424"
                  fz={{ base: rem(32), lg: rem(42) }}
                  fw={700}
                  mb="xs"
                  style={{ fontFamily: "'Nautilus', cursive" }}
                >
                  Стоимость ремонта
                </Title>
                <Text c="dimmed" size="md">
                  Рассчитаем ваш проект за 24 часа
                </Text>
              </Box>

              {/* Форма */}
              <Flex direction="column" gap="lg">
                {/* Строка 1: Имя и Телефон */}
                <Group grow align="flex-start">
                  <TextInput
                    placeholder="Ваше имя"
                    size="lg"
                    radius="md"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.currentTarget.value)}
                    styles={{
                      input: {
                        backgroundColor: '#fff',
                        border: '1px solid transparent',
                        height: 60, // Увеличили высоту для удобства
                        fontSize: 16,
                        boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                        '&:focus': {
                          border: '1px solid #ff8066',
                          boxShadow: '0 0 0 3px rgba(255, 128, 102, 0.15)',
                        },
                      },
                    }}
                  />
                  <TextInput
                    placeholder="+7 (___) ___-__-__"
                    size="lg"
                    radius="md"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.currentTarget.value)}
                    error={errors.phone}
                    styles={{
                      input: {
                        backgroundColor: '#fff',
                        border: errors.phone ? '1px solid #fa5252' : '1px solid transparent',
                        height: 60,
                        fontSize: 16,
                        boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                        '&:focus': {
                          border: errors.phone ? '1px solid #fa5252' : '1px solid #ff8066',
                          boxShadow: errors.phone
                            ? '0 0 0 3px rgba(250, 82, 82, 0.15)'
                            : '0 0 0 3px rgba(255, 128, 102, 0.15)',
                        },
                      },
                    }}
                  />
                </Group>

                {/* Строка 2: Тип объекта и Площадь */}
                <Group grow align="flex-start">
                  <Select
                    placeholder="Тип объекта"
                    data={['Квартира', 'Дом / Вилла', 'Коммерческое помещение']}
                    size="lg"
                    radius="md"
                    value={formData.objectType}
                    onChange={(val) => handleChange('objectType', val || '')}
                    error={errors.objectType}
                    styles={{
                      input: {
                        backgroundColor: '#fff',
                        border: errors.objectType ? '1px solid #fa5252' : '1px solid transparent',
                        height: 60,
                        fontSize: 16,
                        boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                        '&:focus': {
                          border: errors.objectType ? '1px solid #fa5252' : '1px solid #ff8066',
                          boxShadow: errors.objectType
                            ? '0 0 0 3px rgba(250, 82, 82, 0.15)'
                            : '0 0 0 3px rgba(255, 128, 102, 0.15)',
                        },
                      },
                      dropdown: {
                        backgroundColor: '#fff',
                        border: '1px solid #eee',
                        boxShadow: '0 12px 32px rgba(0,0,0,0.1)',
                        borderRadius: 8,
                      },
                      option: {
                        padding: '12px 16px',
                        '&[data-hovered]': { backgroundColor: 'rgba(255, 128, 102, 0.1)' },
                      },
                    }}
                  />
                  <NumberInput
                    placeholder="Площадь, м²"
                    size="lg"
                    radius="md"
                    value={formData.area}
                    onChange={(val) => handleChange('area', val?.toString() || '')}
                    rightSection={
                      <Text size="sm" c="dimmed">
                        м²
                      </Text>
                    }
                    styles={{
                      input: {
                        backgroundColor: '#fff',
                        border: '1px solid transparent',
                        height: 60,
                        fontSize: 16,
                        boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                        '&:focus': {
                          border: '1px solid #ff8066',
                          boxShadow: '0 0 0 3px rgba(255, 128, 102, 0.15)',
                        },
                      },
                    }}
                  />
                </Group>

                {/* Чекбокс */}
                <Checkbox
                  label={
                    <Text size="xs" c="dimmed">
                      Я даю согласие на обработку персональных данных в соответствии с{' '}
                      <Text
                        span
                        c="#242424"
                        style={{ textDecoration: 'underline', cursor: 'pointer' }}
                      >
                        политикой конфиденциальности
                      </Text>
                    </Text>
                  }
                  radius="sm"
                  size="md"
                  styles={{
                    input: {
                      borderColor: '#ddd',
                      '&:checked': { backgroundColor: '#ff8066', borderColor: '#ff8066' },
                    },
                  }}
                />

                {/* Кнопка */}
                <Button
                  fullWidth
                  radius="xl"
                  size="xl"
                  onClick={handleSubmit}
                  disabled={isSubmitting || isSuccess}
                  style={{
                    backgroundColor: isSuccess ? '#28a745' : '#242424',
                    color: '#fff',
                    height: 64,
                    fontWeight: 500,
                    fontSize: rem(16),
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 24px rgba(36, 36, 36, 0.2)',
                    marginTop: '8px',
                  }}
                  styles={{
                    root: {
                      '&:hover': {
                        backgroundColor: isSuccess ? '#28a745' : '#ff8066',
                        color: isSuccess ? '#fff' : '#000',
                      },
                    },
                  }}
                >
                  {isSuccess ? 'Заявка отправлена!' : 'Получить расчет стоимости'}

                  <Box
                    style={{
                      position: 'absolute',
                      right: rem(8),
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: rem(48),
                      height: rem(48),
                      borderRadius: '50%',
                      backgroundColor: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isSuccess ? (
                      <IconCheck size={24} color="#28a745" stroke={3} />
                    ) : (
                      <IconArrowRight size={20} color="#3B382B" stroke={2} />
                    )}
                  </Box>
                </Button>

                {/* Ошибка под кнопкой */}
                {errors.objectType && (
                  <Text c="#fa5252" size="sm" mt="xs" ta="center">
                    {errors.objectType}
                  </Text>
                )}
              </Flex>
            </Flex>
          </Box>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
