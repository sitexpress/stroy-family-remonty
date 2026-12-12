import React, { useState } from 'react';
import { IconChevronRight, IconPhone, IconUser, IconAlertCircle } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import {
  Box,
  Group,
  Text,
  Button,
  UnstyledButton,
  rem,
  Container,
  Drawer,
  Stack,
  Burger,
  ActionIcon,
  Modal,
  TextInput,
  Flex,
} from '@mantine/core';

const NAV_LINKS = [
  { label: 'О нас', path: '#' },
  { label: 'Услуги', path: '#' },
  { label: 'Цены', path: '#' },
  { label: 'Потолки портфолио', path: '/portfolio' },
  { label: 'Ремонты портфолио', path: '/portfolio' },
  { label: 'Отзывы', path: '#' },
  { label: 'Контакты', path: '#' },
];

const Header = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);
  const [modalOpened, setModalOpened] = useState(false);

  // --- СОСТОЯНИЯ ДЛЯ ФОРМЫ ---
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- ВАЛИДАЦИЯ И ОТПРАВКА ---
  const handleSubmit = () => {
    const newErrors: { name?: string; phone?: string } = {};

    // 1. Проверка имени (минимум 2 символа)
    if (!name.trim()) {
      newErrors.name = 'Введите ваше имя';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 буквы';
    }

    // 2. Проверка телефона (ровно 11 цифр)
    const digitsOnly = phone.replace(/\D/g, ''); // Оставляем только цифры
    if (!phone.trim()) {
      newErrors.phone = 'Введите номер телефона';
    } else if (digitsOnly.length !== 11) {
      newErrors.phone = 'Номер должен содержать 11 цифр (например, +79999999999)';
    }

    setErrors(newErrors);

    // Если ошибок нет — отправляем
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);

      // Имитация отправки на сервер
      setTimeout(() => {
        setIsSubmitting(false);
        setModalOpened(false);
        // Очищаем форму после успешной отправки
        setName('');
        setPhone('');
        setErrors({});
        alert('Заявка успешно отправлена!');
      }, 1000);
    }
  };

  // Очистка ошибок при вводе
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.currentTarget.value);
    if (errors.name) {
      setErrors({ ...errors, name: undefined });
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.currentTarget.value);
    if (errors.phone) {
      setErrors({ ...errors, phone: undefined });
    }
  };

  return (
    <>
      <Box
        component="header"
        style={{
          position: 'fixed',
          top: rem(24),
          left: 0,
          right: 0,
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          paddingInline: rem(16),
          pointerEvents: 'none',
        }}
      >
        <Container
          size="xl"
          style={{
            pointerEvents: 'auto',
            maxWidth: rem(1280),
            width: '100%',
            backgroundColor: '#242424',
            borderRadius: rem(24),
            paddingBlock: rem(12),
            paddingInline: rem(20),
            boxShadow:
              '0 10px 30px -10px rgba(80, 60, 30, 0.12), 0 4px 12px -4px rgba(80, 60, 30, 0.06)',
            border: '1px solid rgba(201, 169, 106, 0.12)',
          }}
        >
          <Group justify="space-between" align="center" wrap="nowrap" gap="md">
            {/* Логотип */}
            <Group gap={12} wrap="nowrap" align="center">
              <Text
                c="white"
                style={{
                  fontFamily: "'Nautilus', cursive",
                  fontSize: rem(28),
                  lineHeight: 1,
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                Строй Family
              </Text>
            </Group>

            {/* Центральная навигация (Десктоп) */}
            <Group gap={rem(22)} wrap="nowrap" visibleFrom="lg">
              {NAV_LINKS.map((link) => (
                <UnstyledButton
                  key={link.label}
                  onMouseEnter={() => setHovered(link.label)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    position: 'relative',
                    transition: 'color 500ms ease',
                    color: hovered === link.label ? '#ff8066' : '#fff',
                    paddingBottom: rem(2),
                    cursor: link.path !== '#' ? 'pointer' : 'default',
                  }}
                >
                  <Text
                    fz={rem(14)}
                    fw={500}
                    inherit

                    component={(link.path !== '#' ? Link : 'div') as any}
                    to={link.path !== '#' ? link.path : undefined}
                    td="none"
                    c="inherit"
                  >
                    {link.label}
                  </Text>
                  <Box
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      height: rem(2),
                      width: '100%',
                      backgroundColor: hovered === link.label ? '#ff8066' : 'transparent',
                      transform: hovered === link.label ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left center',
                      transition: 'transform 250ms ease, background-color 200ms ease',
                    }}
                  />
                </UnstyledButton>
              ))}
            </Group>

            {/* Правая часть (Кнопка + Бургер) */}
            <Group gap="md">
              <Button
                visibleFrom="sm"
                radius="xl"
                size="md"
                onClick={() => setModalOpened(true)}
                styles={{
                  root: {
                    background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
                    color: '#3D3528',
                    border: '1px solid rgba(201, 169, 106, 0.25)',
                    boxShadow:
                      '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
                    fontWeight: 600,
                    fontSize: rem(13),
                    letterSpacing: '0.02em',
                    paddingInline: rem(24),
                    transition: 'all 250ms ease',
                    cursor: 'pointer',
                  },
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    '0 6px 16px rgba(80, 60, 30, 0.12), inset 0 1px 0 rgba(255,255,255,0.9)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Оставить заявку
              </Button>

              <Burger
                opened={opened}
                onClick={() => setOpened(true)}
                hiddenFrom="lg"
                color="white"
                size="md"
                aria-label="Открыть меню"
              />
            </Group>
          </Group>
        </Container>
      </Box>

      {/* Мобильное меню */}
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        position="right"
        size="100%"
        hiddenFrom="lg"
        padding="xl"
        styles={{
          root: { zIndex: 2000 },
          header: { display: 'none' },
          body: {
            backgroundColor: '#1A1A1A',
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
          },
          content: { backgroundColor: '#1A1A1A' },
          overlay: { backgroundColor: 'rgba(0,0,0,0.5)' },
        }}
        zIndex={2000}
      >
        <Group justify="space-between" p="xl" align="center">
          <Text c="white" style={{ fontFamily: 'Nautilus', fontSize: rem(24), lineHeight: 1 }}>
            Stroy Family
          </Text>
          <ActionIcon
            onClick={() => setOpened(false)}
            variant="transparent"
            color="white"
            size="lg"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </ActionIcon>
        </Group>

        <Stack gap={0} px="xl" style={{ flex: 1, overflowY: 'auto' }}>
          {NAV_LINKS.map((link) => (
            <Box key={link.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <UnstyledButton
                component={(link.path !== '#' ? Link : 'div') as any}
                to={link.path !== '#' ? link.path : undefined}
                onClick={() => setOpened(false)}
                style={{
                  width: '100%',
                  padding: `${rem(16)} 0`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: link.path !== '#' ? 'pointer' : 'default',
                }}
              >
                <Text c="white" fz="lg" fw={500} style={{ letterSpacing: '0.02em' }}>
                  {link.label}
                </Text>
                <IconChevronRight size={20} color="rgba(255,255,255,0.5)" stroke={1.5} />
              </UnstyledButton>
            </Box>
          ))}
        </Stack>

        <Box p="xl" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Button
            fullWidth
            radius="xl"
            size="lg"
            onClick={() => {
              setOpened(false);
              setModalOpened(true);
            }}
            styles={{
              root: {
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
                color: '#3D3528',
                fontWeight: 600,
                fontSize: rem(15),
              },
            }}
          >
            Оставить заявку
          </Button>
        </Box>
      </Drawer>

      {/* МОДАЛЬНОЕ ОКНО С ФОРМОЙ */}
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        centered
        size="md"
        radius="lg"
        zIndex={3000}
        overlayProps={{
          backgroundOpacity: 0.4,
          blur: 8,
        }}
        styles={{
          content: {
            backgroundColor: '#242424',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 24px 64px -12px rgba(0,0,0,0.5)',
          },
          header: { backgroundColor: '#242424', color: '#fff' },
          title: { color: '#fff', fontFamily: "'Nautilus', cursive", fontSize: rem(24) },
          close: { color: '#fff', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } },
        }}
        title="Оставить заявку"
      >
        <Flex direction="column" gap="md" mt="md">
          <Text c="dimmed" size="sm" mb="xs">
            Оставьте свои контакты, и мы свяжемся с вами в ближайшее время для консультации.
          </Text>

          <TextInput
            placeholder="Ваше имя"
            size="md"
            radius="md"
            value={name}
            onChange={handleNameChange}
            error={errors.name}
            leftSection={<IconUser size={18} color="#888" />}
            styles={{
              input: {
                backgroundColor: 'rgba(255,255,255,0.05)',
                borderColor: errors.name ? '#fa5252' : 'rgba(255,255,255,0.1)',
                color: '#fff',
                height: 50,
                '&:focus': { borderColor: errors.name ? '#fa5252' : '#ff8066' },
                '&::placeholder': { color: '#888' },
              },
              error: { color: '#fa5252', fontSize: '12px' },
            }}
          />

          <TextInput
            placeholder="+7"
            size="md"
            radius="md"
            value={phone}
            onChange={handlePhoneChange}
            error={errors.phone}
            leftSection={<IconPhone size={18} color="#888" />}
            styles={{
              input: {
                backgroundColor: 'rgba(255,255,255,0.05)',
                borderColor: errors.phone ? '#fa5252' : 'rgba(255,255,255,0.1)',
                color: '#fff',
                height: 50,
                '&:focus': { borderColor: errors.phone ? '#fa5252' : '#ff8066' },
                '&::placeholder': { color: '#888' },
              },
              error: { color: '#fa5252', fontSize: '12px' },
            }}
          />

          <Button
            fullWidth
            radius="xl"
            size="lg"
            mt="md"
            loading={isSubmitting}
            style={{
              background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
              color: '#3D3528',
              fontWeight: 600,
              height: 52,
            }}
            onClick={handleSubmit}
          >
            Жду звонка
          </Button>
        </Flex>
      </Modal>
    </>
  );
};

export default Header;
