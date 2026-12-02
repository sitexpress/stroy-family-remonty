// import { Group, Anchor, Container, Button, Text } from '@mantine/core';
// import { IconPhone } from '@tabler/icons-react';

// const navLinks = [
//   { label: 'О компании', href: '#' },
//   { label: 'Дизайн-проект', href: '#' },
//   { label: 'Ремонт', href: '#' },
//   { label: 'Портфолио', href: '#' },
//   { label: 'Отзывы', href: '#' },
//   { label: 'Контакты', href: '#' },
// ];

// export function Header() {
//   const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
//     e.preventDefault();
//   };

//   return (
//     <div style={{ borderBottom: '1px solid #eee', position: 'sticky', top: 0, zIndex: 100, backgroundColor: '#fff' }}>
//       <Container size="xl" h={70}>
//         <Group justify="space-between" h="100%">
//           {/* Логотип (заглушка) */}
//           <Text fw={900} size="xl" c="domeo-teal.6" style={{ letterSpacing: '-0.5px' }}>
//             Stroy Family
//           </Text>

//           {/* Навигация (неактивная) */}
//           <Group gap="xl" visibleFrom="md">
//             {navLinks.map((link) => (
//               <Anchor
//                 key={link.label}
//                 href={link.href}
//                 onClick={handleDisabledClick}
//                 c="dimmed"
//                 fw={500}
//                 style={{ cursor: 'not-allowed', pointerEvents: 'none' }} // pointerEvents: none делает ссылку полностью неинтерактивной
//               >
//                 {link.label}
//               </Anchor>
//             ))}
//           </Group>

//           {/* Контакты и кнопка */}
//           <Group gap="md">
//             <Anchor href="tel:+74951234567" c="dimmed" fw={500} visibleFrom="sm">
//               <Group gap={4}>
//                 <IconPhone size={16} />
//                 <Text span>+7 (495) 123-45-67</Text>
//               </Group>
//             </Anchor>
//             <Button color="domeo-teal" radius="xl">Заказать звонок</Button>
//           </Group>
//         </Group>
//       </Container>
//     </div>
//   );
// }


// import { Group, Anchor, Container, Button, Text, Box, Divider } from '@mantine/core';
// import { IconPhone, IconMapPin } from '@tabler/icons-react';

// const navLinks = [
//   { label: 'О компании', href: '#' },
//   { label: 'Дизайн-проект', href: '#' },
//   { label: 'Ремонт', href: '#' },
//   { label: 'Портфолио', href: '#' },
//   { label: 'Отзывы', href: '#' },
//   { label: 'Контакты', href: '#' },
// ];

// // Ссылки для верхней панели
// const topBarLinks = [
//   { label: 'Отзывы', href: '#' },
//   { label: 'Вопросы-ответы', href: '#' },
//   { label: 'Контакты', href: '#' },
// ];

// export function Header() {
//   const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
//     e.preventDefault();
//   };

//   return (
//     <div style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: '#fff' }}>
//       {/* --- ВЕРХНЯЯ ПАНЕЛЬ (ТЕМНАЯ) --- */}
//       <Box bg="#1f2022" py={6} visibleFrom="sm">
//         <Container size="xl">
//           <Group justify="space-between" align="center">
//             {/* Левая часть: Город и Телефон */}
//             <Group gap="lg">
//               <Anchor href="#" c="gray.4" size="sm" onClick={handleDisabledClick} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//                 <IconMapPin size={14} /> Сочи
//               </Anchor>
//               <Group gap="xs">
//                 <Text size="sm" c="white">+7 (495) 123-45-67</Text>
//                 <Anchor href="#" c="gray.4" size="xs" onClick={handleDisabledClick} style={{ textDecoration: 'underline', cursor: 'pointer' }}>
//                   Позвонить
//                 </Anchor>
//               </Group>
//             </Group>

//             {/* Правая часть: Подчеркнутые ссылки */}
//             <Group gap="md">
//               {topBarLinks.map((link) => (
//                 <Anchor
//                   key={link.label}
//                   href={link.href}
//                   onClick={handleDisabledClick}
//                   c="white"
//                   size="sm"
//                   style={{ 
//                     textUnderlineOffset: '3px',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   {link.label}
//                 </Anchor>
//               ))}
//             </Group>
//           </Group>
//         </Container>
//       </Box>

//       {/* --- ОСНОВНОЕ МЕНЮ (БЕЛОЕ) --- */}
//       <div style={{ borderBottom: '1px solid #eee' }}>
//         <Container size="xl" h={70}>
//           <Group justify="space-between" h="100%">
//             {/* Логотип */}
//             <Text fw={900} size="xl" c="domeo-teal.6" style={{ letterSpacing: '-0.5px' }}>
//               Stroy Family
//             </Text>

//             {/* Навигация (неактивная) */}
//             <Group gap="xl" visibleFrom="md">
//               {navLinks.map((link) => (
//                 <Anchor
//                   key={link.label}
//                   href={link.href}
//                   onClick={handleDisabledClick}
//                   c="dimmed"
//                   fw={500}
//                   style={{ cursor: 'pointer' }}
//                 >
//                   {link.label}
//                 </Anchor>
//               ))}
//             </Group>

//             {/* Кнопка справа */}
//             <Group gap="md">
//               <Button color="domeo-teal" radius="xl">Заказать звонок</Button>
//             </Group>
//           </Group>
//         </Container>
//       </div>
//     </div>
//   );
// // }

// import { useState } from 'react';
// import { Group, Anchor, Container, Button, Text, Box, Burger, Drawer, Accordion } from '@mantine/core';
// import { IconPhone, IconMapPin, IconChevronDown, IconArrowRight } from '@tabler/icons-react';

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

// // Данные для мобильного меню (из второго скриншота)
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

//   return (
//     <>
//       <div style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: '#fff' }}>
//         {/* --- ВЕРХНЯЯ ПАНЕЛЬ (ДЕСКТОП) --- */}
//         <Box bg="#1f2022" py={6} visibleFrom="sm">
//           <Container size="xl">
//             <Group justify="space-between" align="center">
//               <Group gap="lg">
//                 <Anchor href="#" c="gray.4" size="sm" onClick={handleDisabledClick} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//                   <IconMapPin size={14} /> Сочи
//                 </Anchor>
//                 <Group gap="xs">
//                   <Text size="sm" c="white">+7 (495) 123-45-67</Text>
//                   <Anchor href="#" c="gray.4" size="xs" onClick={handleDisabledClick} style={{ textDecoration: 'underline' }}>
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
//                     style={{ textDecoration: 'underline', textUnderlineOffset: '3px', cursor: 'pointer' }}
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
//               <Text fw={900} size="xl" c="domeo-teal.6" style={{ letterSpacing: '-0.5px' }}>
//                 Stroy Family
//               </Text>
//               <Group gap="xl">
//                 {navLinks.map((link) => (
//                   <Anchor key={link.label} href={link.href} onClick={handleDisabledClick} c="dimmed" fw={500} style={{ cursor: 'pointer' }}>
//                     {link.label}
//                   </Anchor>
//                 ))}
//               </Group>
//               <Button color="domeo-teal" radius="xl">Заказать звонок</Button>
//             </Group>
//           </Container>
//         </Box>

//         {/* --- МОБИЛЬНАЯ ШАПКА --- */}
//         <Box hiddenFrom="md" bg="#111" style={{ borderBottom: '1px solid #222' }}>
//           <Container size="xl" h={65}>
//             <Group justify="space-between" align="center" h="100%" wrap="nowrap">
              
//               {/* Логотип */}
//               {/* <Box style={{ border: '1px solid #fce8b2', padding: '2px 8px', flexShrink: 0 }}> */}
//                 <Text fw={700} size="sm" c="#fce8b2" style={{ letterSpacing: '-0.5px' }}>
//                   Stroy Family
//                 </Text>
 
//               {/* </Box> */}

//               {/* Телефон и Город */}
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

//               {/* Бургер */}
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
          
//           {/* Верхняя часть меню */}
//           {mobileMenuItems.map((item) => (
//             <Group
//               key={item}
//               justify="space-between"
//               py="md"
//               style={{ borderBottom: '1px solid #333', cursor: 'not-allowed' }}
//               onClick={handleDisabledClick as any}
//             >
//               <Text c="white" size="lg" fw={500}>{item}</Text>
//               <IconArrowRight size={16} color="#888" />
//             </Group>
//           ))}

//           {/* Нижняя часть меню */}
//           <Box mt="xl">
//             {mobileFooterLinks.map((item) => (
//               <Text
//                 key={item}
//                 c="white"
//                 size="md"
//                 py="xs"
//                 style={{ cursor: 'not-allowed' }}
//                 onClick={handleDisabledClick as any}
//               >
//                 {item}
//               </Text>
//             ))}
//           </Box>

//           {/* Почта */}
//           <Box mt="lg" pb="xl">
//             <Anchor href="#" onClick={handleDisabledClick} c="white" size="md" style={{ textDecoration: 'underline' }}>
//               info@stroy-family.ru
//             </Anchor>
//           </Box>

//         </Box>
//       </Drawer>
//     </>
//   );
// }

import { useState } from 'react';
import { Group, Anchor, Container, Button, Text, Box, Burger, Drawer, Accordion } from '@mantine/core';
import { IconPhone, IconMapPin, IconChevronDown, IconArrowRight } from '@tabler/icons-react';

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

// Данные для мобильного меню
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

  return (
    <>
      <div style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: '#fff' }}>
        {/* --- ВЕРХНЯЯ ПАНЕЛЬ (ДЕСКТОП) --- */}
        <Box bg="#1f2022" py={6} visibleFrom="sm">
          <Container size="xl">
            <Group justify="space-between" align="center">
              <Group gap="lg">
                <Anchor href="#" c="gray.4" size="sm" onClick={handleDisabledClick} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <IconMapPin size={14} /> Сочи
                </Anchor>
                <Group gap="xs">
                  <Text size="sm" c="white">+7 (495) 123-45-67</Text>
                  <Anchor href="#" c="gray.4" size="xs" onClick={handleDisabledClick} style={{ textDecoration: 'underline' }}>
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
                    style={{ textDecoration: 'underline', textUnderlineOffset: '3px', cursor: 'pointer' }}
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
              <Text fw={900} size="xl" c="#ff8066" style={{ letterSpacing: '-0.5px' }}>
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
                    style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                    // Добавлен ховер для ссылок навигации
                    onMouseEnter={(e) => e.currentTarget.style.color = '#c34a36'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#868e96'}
                  >
                    {link.label}
                  </Anchor>
                ))}
              </Group>
              
              {/* Кнопка: #ff8066 по умолчанию, #c34a36 при наведении */}
              <Button 
                radius="xl"
                style={{ 
                  backgroundColor: '#ff8066',
                  color: '#fff',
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
                Заказать звонок
              </Button>
            </Group>
          </Container>
        </Box>

        {/* --- МОБИЛЬНАЯ ШАПКА --- */}
        <Box hiddenFrom="md" bg="#111" style={{ borderBottom: '1px solid #222' }}>
          <Container size="xl" h={65}>
            <Group justify="space-between" align="center" h="100%" wrap="nowrap">
              
              {/* Логотип мобильный */}
              <Text fw={700} size="sm" c="#ff8066" style={{ letterSpacing: '-0.5px' }}>
                Stroy Family
              </Text>
 
              {/* Телефон и Город */}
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

              {/* Бургер */}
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
          
          {/* Верхняя часть меню */}
          {mobileMenuItems.map((item) => (
            <Group
              key={item}
              justify="space-between"
              py="md"
              style={{ borderBottom: '1px solid #333', cursor: 'not-allowed' }}
              onClick={handleDisabledClick as any}
            >
              <Text c="white" size="lg" fw={500}>{item}</Text>
              <IconArrowRight size={16} color="#888" />
            </Group>
          ))}

          {/* Нижняя часть меню */}
          <Box mt="xl">
            {mobileFooterLinks.map((item) => (
              <Text
                key={item}
                c="white"
                size="md"
                py="xs"
                style={{ cursor: 'not-allowed' }}
                onClick={handleDisabledClick as any}
              >
                {item}
              </Text>
            ))}
          </Box>

          {/* Почта */}
          <Box mt="lg" pb="xl">
            <Anchor 
              href="#" 
              onClick={handleDisabledClick} 
              c="#ff8066" // Заменил цвет почты на акцентный
              size="md" 
              style={{ textDecoration: 'underline' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#c34a36'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#ff8066'}
            >
              info@stroy-family.ru
            </Anchor>
          </Box>

        </Box>
      </Drawer>
    </>
  );
}