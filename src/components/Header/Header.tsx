
// import { useState } from 'react';
// import { Group, Anchor, Container, Button, Text, Box, Burger, Drawer } from '@mantine/core';
// import { IconMapPin, IconArrowRight } from '@tabler/icons-react';

// const navLinks = [
//   { label: 'О компании', href: '#' },
//   { label: 'Дизайн-проект', href: '#' },
//   { label: 'Ремонт', href: '#' },
//   { label: 'Портфолио', href: '#' },
//   { label: 'Отзывы', href: '#' },
//   { label: 'Контакты', href: '#' },
// ];

// const topBarLinks = [
//   { label: 'Отзывы', href: '#' },
//   { label: 'Вопросы-ответы', href: '#' },
//   { label: 'Контакты', href: '#' },
// ];

// const mobileMenuItems = [
//   'Ремонт',
//   'Дизайн',
//   'Меблировка',
//   'Услуги',
//   'О Нас',
// ];

// const mobileFooterLinks = [
//   'Блог',
//   'Новости',
//   'СМИ о нас',
//   'Партнёрам',
//   'Отзывы',
//   'Вопросы-ответы',
// ];

// export function Header() {
//   const [opened, setOpened] = useState(false);

//   const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
//     e.preventDefault();
//   };

//   const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
//     e.currentTarget.style.color = '#c34a36';
//   };
//   const handleMouseLeave = (e: React.MouseEvent<HTMLElement>, defaultColor: string) => {
//     e.currentTarget.style.color = defaultColor;
//   };

//   // Стили для логотипа (White / Black)
//   const logoStyle = {
//     fontWeight: 900,
//     fontSize: '1.25rem',
//     letterSpacing: '-0.5px',
//     textTransform: 'uppercase' as const,
//     display: 'inline-block',
//   };

//   const desktopLogoStyle = {
//     ...logoStyle,
//     color: '#000',
//     border: '2px solid #000',
//     padding: '2px 10px',
//     borderRadius: '4px',
//   };

//   const mobileLogoStyle = {
//     ...logoStyle,
//     fontSize: '1rem',
//     color: '#fff',
//     border: '2px solid #fff',
//     padding: '2px 8px',
//     borderRadius: '4px',
//   };

//   return (
//     <>
//       {/* Внедряем CSS для анимации подчеркивания */}
//       <style>{`
//         .animated-underline {
//           position: relative;
//           text-decoration: none !important;
//         }
//         .animated-underline::after {
//           content: '';
//           position: absolute;
//           width: 0;
//           height: 2px;
//           bottom: -4px;
//           left: 0;
//           background-color: #c34a36; /* Цвет подчеркивания (темно-оранжевый) */
//           transition: width 0.3s ease-in-out;
//         }
//         .animated-underline:hover::after {
//           width: 100%;
//         }
//       `}</style>

//       <div style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: '#fff' }}>
//         {/* --- ВЕРХНЯЯ ПАНЕЛЬ (ДЕСКТОП) --- */}
//         <Box bg="#1f2022" py={6} visibleFrom="sm">
//           <Container size="xl">
//             <Group justify="space-between" align="center">
//               <Group gap="lg">
//                 <Anchor 
//                   href="#" 
//                   c="gray.4" 
//                   size="sm" 
//                   onClick={handleDisabledClick} 
//                   style={{ display: 'flex', alignItems: 'center', gap: '4px', transition: 'color 0.2s' }}
//                   onMouseEnter={(e) => handleMouseEnter(e)}
//                   onMouseLeave={(e) => handleMouseLeave(e, '#ced4da')}
//                 >
//                   <IconMapPin size={14} /> Сочи
//                 </Anchor>
//                 <Group gap="xs">
//                   <Text size="sm" c="white">+7 (495) 123-45-67</Text>
//                   <Anchor 
//                     href="#" 
//                     c="gray.4" 
//                     size="xs" 
//                     onClick={handleDisabledClick} 
//                     style={{ textDecoration: 'underline', transition: 'color 0.2s' }}
//                     onMouseEnter={(e) => handleMouseEnter(e)}
//                     onMouseLeave={(e) => handleMouseLeave(e, '#ced4da')}
//                   >
//                     Позвонить
//                   </Anchor>
//                 </Group>
//               </Group>
//               <Group gap="md">
//                 {topBarLinks.map((link) => (
//                   <Anchor
//                     key={link.label}
//                     href={link.href}
//                     onClick={handleDisabledClick}
//                     c="white"
//                     size="sm"
//                     style={{ textDecoration: 'underline', textUnderlineOffset: '3px', cursor: 'pointer', transition: 'color 0.2s' }}
//                     onMouseEnter={(e) => handleMouseEnter(e)}
//                     onMouseLeave={(e) => handleMouseLeave(e, '#ffffff')}
//                   >
//                     {link.label}
//                   </Anchor>
//                 ))}
//               </Group>
//             </Group>
//           </Container>
//         </Box>

//         {/* --- ОСНОВНОЕ МЕНЮ (ДЕСКТОП) --- */}
//         <Box visibleFrom="md" style={{ borderBottom: '1px solid #eee' }}>
//           <Container size="xl" h={70}>
//             <Group justify="space-between" h="100%">
//               <Text style={desktopLogoStyle}>
//                 Stroy Family
//               </Text>
              
//               <Group gap="xl">
//                 {navLinks.map((link) => (
//                   <Anchor 
//                     key={link.label} 
//                     href={link.href} 
//                     onClick={handleDisabledClick} 
//                     c="dimmed" 
//                     fw={500} 
//                     className="animated-underline" // <--- Добавлен класс
//                     style={{ cursor: 'pointer', transition: 'color 0.2s' }}
//                     onMouseEnter={(e) => handleMouseEnter(e)}
//                     onMouseLeave={(e) => handleMouseLeave(e, '#868e96')}
//                   >
//                     {link.label}
//                   </Anchor>
//                 ))}
//               </Group>
              
//               <Button 
//                 variant='outline'
//                 radius="md"
//                 c="dimmed"
//                 style={{ 
//                   color: '#000',
//                   transition: 'background-color 0.2s ease',
//                   border: "1px solid #ff8066"
//                 }}
//                 styles={{
//                   root: {
//                     '&:hoverColor': {
//                       backgroundColor: '#c34a36',
//                     },
//                   },
//                 }}
//                 className="custom-hero-btn"
//               >
//                 Заказать звонок
//               </Button>
//             </Group>
//           </Container>
//         </Box>

//         {/* --- МОБИЛЬНАЯ ШАПКА --- */}
//         <Box hiddenFrom="md" bg="#242424" style={{ borderBottom: '1px solid #222' }}>
//           <Container size="xl" h={65}>
//             <Group justify="space-between" align="center" h="100%" wrap="nowrap">
              
//               <Text style={mobileLogoStyle}>
//                 Stroy Family
//               </Text>
 
//               <Box ta="center" style={{ flexGrow: 1 }}>
//                 <Anchor href="tel:+74951234567" c="white" size="sm" fw={500} style={{ display: 'block', textDecoration: 'none' }}>
//                   +7 (499) 290-17-07
//                 </Anchor>
//                 <Anchor
//                   href="#"
//                   onClick={handleDisabledClick}
//                   c="white"
//                   size="xs"
//                   style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', textDecoration: 'none', marginTop: '2px' }}
//                 >
//                    Сочи
//                 </Anchor>
//               </Box>

//               <Burger opened={opened} onClick={() => setOpened(true)} color="white" size="sm" />
//             </Group>
//           </Container>
//         </Box>
//       </div>

//       {/* --- ВЫПАДАЮЩЕЕ МОБИЛЬНОЕ МЕНЮ --- */}
//       <Drawer
//         opened={opened}
//         onClose={() => setOpened(false)}
//         size="100%"
//         padding={0}
//         hiddenFrom="md"
//         styles={{
//           body: { backgroundColor: '#111', color: 'white', display: 'flex', flexDirection: 'column', height: '100%' },
//           header: { backgroundColor: '#111', color: 'white', borderBottom: '1px solid #222', padding: '10px 16px' },
//           close: { color: 'white', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } },
//         }}
//       >
//         <Box style={{ padding: '0 20px', flexGrow: 1 }}>
          
//           {mobileMenuItems.map((item) => (
//             <Group
//               key={item}
//               justify="space-between"
//               py="md"
//               style={{ borderBottom: '1px solid #333', cursor: 'not-allowed', transition: 'color 0.2s' }}
//               onClick={handleDisabledClick as any}
//               onMouseEnter={(e) => handleMouseEnter(e)}
//               onMouseLeave={(e) => handleMouseLeave(e, '#ffffff')}
//             >
//               <Text c="white" size="lg" fw={500}>{item}</Text>
//               <IconArrowRight size={16} color="#888" />
//             </Group>
//           ))}

//           <Box mt="xl">
//             {mobileFooterLinks.map((item) => (
//               <Text
//                 key={item}
//                 c="white"
//                 size="md"
//                 py="xs"
//                 style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
//                 onClick={handleDisabledClick as any}
//                 onMouseEnter={(e) => handleMouseEnter(e)}
//                 onMouseLeave={(e) => handleMouseLeave(e, '#ffffff')}
//               >
//                 {item}
//               </Text>
//             ))}
//           </Box>

//           <Box mt="lg" pb="xl">
//             <Anchor 
//               href="#" 
//               onClick={handleDisabledClick} 
//               c="#ff8066" 
//               size="md" 
//               style={{ textDecoration: 'underline', transition: 'color 0.2s' }}
//               onMouseEnter={(e) => handleMouseEnter(e)}
//               onMouseLeave={(e) => handleMouseLeave(e, '#ff8066')}
//             >
//               info@stroy-family.ru
//             </Anchor>
//           </Box>

//         </Box>
//       </Drawer>
//     </>
//   );
// }
import React, { useState } from 'react';
import {
  Box,
  Group,
  Text,
  Button,
  UnstyledButton,
  Stack,
  rem,
  Container,
} from '@mantine/core';

const NAV_LINKS = [
  'О нас',
  'Услуги',
  'Цены',
  'Проекты',
  'Кейсы',
  'Стили',
  'Отзывы',
  'Блог',
  'Контакты',
];

// Монограмма "SP" в виде SVG
const LogoMark = () => (
  <Box
    style={{
      width: rem(44),
      height: rem(44),
      borderRadius: '50%',
      border: '1px solid #C9A96A',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M16 7.5C16 7.5 14.5 6 12 6C9.5 6 8 7.5 8 9C8 10.5 9.5 11 12 11.5C14.5 12 16 12.5 16 14.5C16 16.5 14.5 18 12 18C9.5 18 8 16.5 8 16.5"
        stroke="#C9A96A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M13 4V6M13 18V20"
        stroke="#C9A96A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  </Box>
);

const Header = () => {
  const [hovered, setHovered] = useState(null);

  return (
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
          {/* Левая часть — логотип */}
          <Group gap={12} wrap="nowrap" align="center">
                 <Text >
                Stroy Family
           </Text>
          </Group>

          {/* Центральная навигация */}
          <Group gap={rem(22)} wrap="nowrap" visibleFrom="lg">
            {NAV_LINKS.map((link) => (
              <UnstyledButton
                key={link}
                onMouseLeave={() => setHovered(null)}
                style={{
                  position: 'relative',
                  transition: 'color 200ms ease',
                  color: hovered === link ? '#ff8066' : '#fff',
                }}
              >
                <Text fz={rem(14)} fw={500} inherit>
                  {link}
                </Text>
                {/* Подчёркивание при ховере */}
                <Box
                  style={{
                    position: 'absolute',
                    bottom: rem(-4),
                    left: 0,
                    right: 0,
                    height: 1,
                    backgroundColor: '#ff8066',
                    transform: hovered === link ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'center',
                    transition: 'transform 250ms ease',
                  }}
                />
              </UnstyledButton>
            ))}
          </Group>

          {/* Правая часть — кнопка */}
          <Button
            radius="xl"
            size="md"
            styles={{
              root: {
                background:
                  'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
                color: '#3D3528',
                border: '1px solid rgba(201, 169, 106, 0.25)',
                boxShadow:
                  '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
                fontWeight: 600,
                fontSize: rem(13),
                letterSpacing: '0.02em',
                paddingInline: rem(24),
                transition: 'all 250ms ease',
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
        </Group>
      </Container>
    </Box>
  );
};

export default Header;