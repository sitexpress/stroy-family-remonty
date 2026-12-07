// import React, { useState } from 'react'
// import { Box, Group, Text, Button, UnstyledButton, Stack, rem, Container } from '@mantine/core'

// const NAV_LINKS = [
//   'О нас',
//   'Услуги',
//   'Цены',
//   'Проекты',
//   'Кейсы',
//   'Стили',
//   'Отзывы',
//   'Блог',
//   'Контакты',
// ]

// // Монограмма "SP" в виде SVG
// const LogoMark = () => (
//   <Box
//     style={{
//       width: rem(44),
//       height: rem(44),
//       borderRadius: '50%',
//       border: '1px solid #C9A96A',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       flexShrink: 0,
//     }}
//   >
//     <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//       <path
//         d="M16 7.5C16 7.5 14.5 6 12 6C9.5 6 8 7.5 8 9C8 10.5 9.5 11 12 11.5C14.5 12 16 12.5 16 14.5C16 16.5 14.5 18 12 18C9.5 18 8 16.5 8 16.5"
//         stroke="#C9A96A"
//         strokeWidth="1.2"
//         strokeLinecap="round"
//       />
//       <path d="M13 4V6M13 18V20" stroke="#C9A96A" strokeWidth="1.2" strokeLinecap="round" />
//     </svg>
//   </Box>
// )

// const Header = () => {
//   const [hovered, setHovered] = useState(null)

//   return (
//     <Box
//       component="header"
//       style={{
//         position: 'fixed',
//         top: rem(24),
//         left: 0,
//         right: 0,
//         zIndex: 1000,
//         display: 'flex',
//         justifyContent: 'center',
//         paddingInline: rem(16),
//         pointerEvents: 'none',
//       }}
//     >
//       <Container
//         size="xl"
//         style={{
//           pointerEvents: 'auto',
//           maxWidth: rem(1280),
//           width: '100%',
//           backgroundColor: '#242424',
//           borderRadius: rem(24),
//           paddingBlock: rem(12),
//           paddingInline: rem(20),
//           boxShadow:
//             '0 10px 30px -10px rgba(80, 60, 30, 0.12), 0 4px 12px -4px rgba(80, 60, 30, 0.06)',
//           border: '1px solid rgba(201, 169, 106, 0.12)',
//         }}
//       >
//         <Group justify="space-between" align="center" wrap="nowrap" gap="md">
//           {/* Левая часть — логотип */}
//           <Group gap={12} wrap="nowrap" align="center">
//             <Text
//               c="white"
//               style={{
//                 fontFamily: "'Nautilus', cursive", // Имя должно точно совпадать с @font-face
//                 fontSize: rem(28),
//                 lineHeight: 1,
//                 letterSpacing: '0.02em',
//                 whiteSpace: 'nowrap',
//               }}
//             >
//               Строй Family
//             </Text>
//           </Group>

//           {/* Центральная навигация */}
//           <Group gap={rem(22)} wrap="nowrap" visibleFrom="lg">
//             {NAV_LINKS.map((link) => (
//               <UnstyledButton
//                 key={link}
//                 onMouseLeave={() => setHovered(null)}
//                 style={{
//                   position: 'relative',
//                   transition: 'color 200ms ease',
//                   color: hovered === link ? '#ff8066' : '#fff',
//                 }}
//               >
//                 <Text fz={rem(14)} fw={500} inherit >
//                   {link}
//                 </Text>
//                 {/* Подчёркивание при ховере */}
//                 <Box
//                   style={{
//                     position: 'absolute',
//                     bottom: rem(-4),
//                     left: 0,
//                     right: 0,
//                     height: 1,
//                     backgroundColor: '#ff8066',
//                     transform: hovered === link ? 'scaleX(1)' : 'scaleX(0)',
//                     transformOrigin: 'center',
//                     transition: 'transform 250ms ease',
//                   }}
//                 />
//               </UnstyledButton>
//             ))}
//           </Group>

//           {/* Правая часть — кнопка */}
//           <Button
//             radius="xl"
//             size="md"
//             styles={{
//               root: {
//                 background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
//                 color: '#3D3528',
//                 border: '1px solid rgba(201, 169, 106, 0.25)',
//                 boxShadow: '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
//                 fontWeight: 600,
//                 fontSize: rem(13),
//                 letterSpacing: '0.02em',
//                 paddingInline: rem(24),
//                 transition: 'all 250ms ease',
//               },
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.boxShadow =
//                 '0 6px 16px rgba(80, 60, 30, 0.12), inset 0 1px 0 rgba(255,255,255,0.9)'
//               e.currentTarget.style.transform = 'translateY(-1px)'
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.boxShadow =
//                 '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)'
//               e.currentTarget.style.transform = 'translateY(0)'
//             }}
//           >
//             Оставить заявку
//           </Button>
//         </Group>
//       </Container>
//     </Box>
//   )
// }

// export default Header

import React, { useState } from 'react'
import { Box, Group, Text, Button, UnstyledButton, rem, Container } from '@mantine/core'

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
]

const Header = () => {
  const [hovered, setHovered] = useState<string | null>(null)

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
            <Text
              c="white"
              style={{
                fontFamily: "'Nautilus', cursive", // Имя должно точно совпадать с @font-face
                fontSize: rem(28),
                lineHeight: 1,
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              Строй Family
            </Text>
          </Group>

          {/* Центральная навигация */}
          <Group gap={rem(22)} wrap="nowrap" visibleFrom="lg">
            {NAV_LINKS.map((link) => (
              <UnstyledButton
                key={link}
                onMouseEnter={() => setHovered(link)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  position: 'relative',
                  transition: 'color 500ms ease',
                  color: hovered === link ? '#ff8066' : '#fff',
                  paddingBottom: rem(2), // место под линию
                  cursor:"pointer"
                }}
              >
                <Text fz={rem(14)} fw={500} inherit>
                  {link}
                </Text>

                {/* Подчёркивание: растёт слева направо */}
                <Box
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    height: rem(2), // чуть толще стандартного
                    width: '100%',
                    backgroundColor: hovered === link ? '#ff8066' : 'transparent',
                    transform: hovered === link ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left center', // ключ: растёт слева
                    transition: 'transform 250ms ease, background-color 200ms ease',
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
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EEE9 100%)',
                color: '#3D3528',
                border: '1px solid rgba(201, 169, 106, 0.25)',
                boxShadow: '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
                fontWeight: 600,
                fontSize: rem(13),
                letterSpacing: '0.02em',
                paddingInline: rem(24),
                transition: 'all 250ms ease',
                cursor: "pointer"
              },
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                '0 6px 16px rgba(80, 60, 30, 0.12), inset 0 1px 0 rgba(255,255,255,0.9)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow =
                '0 2px 6px rgba(80, 60, 30, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Оставить заявку
          </Button>
        </Group>
      </Container>
    </Box>
  )
}

export default Header
