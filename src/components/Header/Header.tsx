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
//     fontSize: '1rem', // Чуть меньше для мобилок
//     color: '#fff',
//     border: '2px solid #fff',
//     padding: '2px 8px',
//     borderRadius: '4px',
//   };

  

//   return (
//     <>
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
//               {/* Новый стилизованный логотип для десктопа */}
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
//                   // backgroundColor: 'transparent',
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
              
//               {/* Новый стилизованный логотип для мобилок */}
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


import { useState } from 'react';
import { Group, Anchor, Container, Button, Text, Box, Burger, Drawer } from '@mantine/core';
import { IconMapPin, IconArrowRight } from '@tabler/icons-react';

const navLinks = [
  { label: 'О компании', href: '#' },
  { label: 'Дизайн-проект', href: '#' },
  { label: 'Ремонт', href: '#' },
  { label: 'Портфолио', href: '#' },
  { label: 'Отзывы', href: '#' },
  { label: 'Контакты', href: '#' },
];

const topBarLinks = [
  { label: 'Отзывы', href: '#' },
  { label: 'Вопросы-ответы', href: '#' },
  { label: 'Контакты', href: '#' },
];

const mobileMenuItems = [
  'Ремонт',
  'Дизайн',
  'Меблировка',
  'Услуги',
  'О Нас',
];

const mobileFooterLinks = [
  'Блог',
  'Новости',
  'СМИ о нас',
  'Партнёрам',
  'Отзывы',
  'Вопросы-ответы',
];

export function Header() {
  const [opened, setOpened] = useState(false);

  const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.color = '#c34a36';
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>, defaultColor: string) => {
    e.currentTarget.style.color = defaultColor;
  };

  // Стили для логотипа (White / Black)
  const logoStyle = {
    fontWeight: 900,
    fontSize: '1.25rem',
    letterSpacing: '-0.5px',
    textTransform: 'uppercase' as const,
    display: 'inline-block',
  };

  const desktopLogoStyle = {
    ...logoStyle,
    color: '#000',
    border: '2px solid #000',
    padding: '2px 10px',
    borderRadius: '4px',
  };

  const mobileLogoStyle = {
    ...logoStyle,
    fontSize: '1rem',
    color: '#fff',
    border: '2px solid #fff',
    padding: '2px 8px',
    borderRadius: '4px',
  };

  return (
    <>
      {/* Внедряем CSS для анимации подчеркивания */}
      <style>{`
        .animated-underline {
          position: relative;
          text-decoration: none !important;
        }
        .animated-underline::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #c34a36; /* Цвет подчеркивания (темно-оранжевый) */
          transition: width 0.3s ease-in-out;
        }
        .animated-underline:hover::after {
          width: 100%;
        }
      `}</style>

      <div style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: '#fff' }}>
        {/* --- ВЕРХНЯЯ ПАНЕЛЬ (ДЕСКТОП) --- */}
        <Box bg="#1f2022" py={6} visibleFrom="sm">
          <Container size="xl">
            <Group justify="space-between" align="center">
              <Group gap="lg">
                <Anchor 
                  href="#" 
                  c="gray.4" 
                  size="sm" 
                  onClick={handleDisabledClick} 
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => handleMouseEnter(e)}
                  onMouseLeave={(e) => handleMouseLeave(e, '#ced4da')}
                >
                  <IconMapPin size={14} /> Сочи
                </Anchor>
                <Group gap="xs">
                  <Text size="sm" c="white">+7 (495) 123-45-67</Text>
                  <Anchor 
                    href="#" 
                    c="gray.4" 
                    size="xs" 
                    onClick={handleDisabledClick} 
                    style={{ textDecoration: 'underline', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => handleMouseEnter(e)}
                    onMouseLeave={(e) => handleMouseLeave(e, '#ced4da')}
                  >
                    Позвонить
                  </Anchor>
                </Group>
              </Group>
              <Group gap="md">
                {topBarLinks.map((link) => (
                  <Anchor
                    key={link.label}
                    href={link.href}
                    onClick={handleDisabledClick}
                    c="white"
                    size="sm"
                    style={{ textDecoration: 'underline', textUnderlineOffset: '3px', cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => handleMouseEnter(e)}
                    onMouseLeave={(e) => handleMouseLeave(e, '#ffffff')}
                  >
                    {link.label}
                  </Anchor>
                ))}
              </Group>
            </Group>
          </Container>
        </Box>

        {/* --- ОСНОВНОЕ МЕНЮ (ДЕСКТОП) --- */}
        <Box visibleFrom="md" style={{ borderBottom: '1px solid #eee' }}>
          <Container size="xl" h={70}>
            <Group justify="space-between" h="100%">
              <Text style={desktopLogoStyle}>
                Stroy Family
              </Text>
              
              <Group gap="xl">
                {navLinks.map((link) => (
                  <Anchor 
                    key={link.label} 
                    href={link.href} 
                    onClick={handleDisabledClick} 
                    c="dimmed" 
                    fw={500} 
                    className="animated-underline" // <--- Добавлен класс
                    style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => handleMouseEnter(e)}
                    onMouseLeave={(e) => handleMouseLeave(e, '#868e96')}
                  >
                    {link.label}
                  </Anchor>
                ))}
              </Group>
              
              <Button 
                variant='outline'
                radius="md"
                c="dimmed"
                style={{ 
                  color: '#000',
                  transition: 'background-color 0.2s ease',
                  border: "1px solid #ff8066"
                }}
                styles={{
                  root: {
                    '&:hoverColor': {
                      backgroundColor: '#c34a36',
                    },
                  },
                }}
                className="custom-hero-btn"
              >
                Заказать звонок
              </Button>
            </Group>
          </Container>
        </Box>

        {/* --- МОБИЛЬНАЯ ШАПКА --- */}
        <Box hiddenFrom="md" bg="#242424" style={{ borderBottom: '1px solid #222' }}>
          <Container size="xl" h={65}>
            <Group justify="space-between" align="center" h="100%" wrap="nowrap">
              
              <Text style={mobileLogoStyle}>
                Stroy Family
              </Text>
 
              <Box ta="center" style={{ flexGrow: 1 }}>
                <Anchor href="tel:+74951234567" c="white" size="sm" fw={500} style={{ display: 'block', textDecoration: 'none' }}>
                  +7 (499) 290-17-07
                </Anchor>
                <Anchor
                  href="#"
                  onClick={handleDisabledClick}
                  c="white"
                  size="xs"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', textDecoration: 'none', marginTop: '2px' }}
                >
                   Сочи
                </Anchor>
              </Box>

              <Burger opened={opened} onClick={() => setOpened(true)} color="white" size="sm" />
            </Group>
          </Container>
        </Box>
      </div>

      {/* --- ВЫПАДАЮЩЕЕ МОБИЛЬНОЕ МЕНЮ --- */}
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        size="100%"
        padding={0}
        hiddenFrom="md"
        styles={{
          body: { backgroundColor: '#111', color: 'white', display: 'flex', flexDirection: 'column', height: '100%' },
          header: { backgroundColor: '#111', color: 'white', borderBottom: '1px solid #222', padding: '10px 16px' },
          close: { color: 'white', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } },
        }}
      >
        <Box style={{ padding: '0 20px', flexGrow: 1 }}>
          
          {mobileMenuItems.map((item) => (
            <Group
              key={item}
              justify="space-between"
              py="md"
              style={{ borderBottom: '1px solid #333', cursor: 'not-allowed', transition: 'color 0.2s' }}
              onClick={handleDisabledClick as any}
              onMouseEnter={(e) => handleMouseEnter(e)}
              onMouseLeave={(e) => handleMouseLeave(e, '#ffffff')}
            >
              <Text c="white" size="lg" fw={500}>{item}</Text>
              <IconArrowRight size={16} color="#888" />
            </Group>
          ))}

          <Box mt="xl">
            {mobileFooterLinks.map((item) => (
              <Text
                key={item}
                c="white"
                size="md"
                py="xs"
                style={{ cursor: 'not-allowed', transition: 'color 0.2s' }}
                onClick={handleDisabledClick as any}
                onMouseEnter={(e) => handleMouseEnter(e)}
                onMouseLeave={(e) => handleMouseLeave(e, '#ffffff')}
              >
                {item}
              </Text>
            ))}
          </Box>

          <Box mt="lg" pb="xl">
            <Anchor 
              href="#" 
              onClick={handleDisabledClick} 
              c="#ff8066" 
              size="md" 
              style={{ textDecoration: 'underline', transition: 'color 0.2s' }}
              onMouseEnter={(e) => handleMouseEnter(e)}
              onMouseLeave={(e) => handleMouseLeave(e, '#ff8066')}
            >
              info@stroy-family.ru
            </Anchor>
          </Box>

        </Box>
      </Drawer>
    </>
  );
}