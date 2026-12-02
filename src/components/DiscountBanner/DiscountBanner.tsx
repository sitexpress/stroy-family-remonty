// import { useState } from 'react';
// import { Box, Text, ActionIcon, Anchor, Group } from '@mantine/core';
// import { IconX } from '@tabler/icons-react';

// export function DiscountBanner() {
//   const [isVisible, setIsVisible] = useState(true);

//   if (!isVisible) return null;

//   return (
//     <Box
//       style={{
//         backgroundColor: '#fce8b2', // Светло-желтый фон как на скриншоте
//         padding: '12px 20px',
//         position: 'relative',
//         zIndex: 1000,
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//       }}
//     >
//       <Text size="sm" c="black" fw={500}>
//         ВНИМАНИЕ: <Anchor href="#" c="black" style={{ textDecoration: 'underline' }}>Скидки до 40%</Anchor> на выделенные работы до 31 декабря. Оставьте заявку сейчас!
//       </Text>
//       <ActionIcon
//         variant="transparent"
//         color="black"
//         onClick={() => setIsVisible(false)}
//         style={{ position: 'absolute', right: 20 }}
//         aria-label="Закрыть баннер"
//       >
//         <IconX size={20} />
//       </ActionIcon>
//     </Box>
//   );
// }

import { useState } from 'react';
import { Box, Text, ActionIcon, Anchor, Group } from '@mantine/core';
import { IconX } from '@tabler/icons-react';

export function DiscountBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <Box
      style={{
        backgroundColor: '#fce8b2',
        padding: '10px 0px 10px 16px',
        position: 'relative',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text size="xs" c="black" fw={500} style={{ lineHeight: 1.4, paddingRight: 30 }}>
        <Anchor href="#" c="black" fw={700}>ВНИМАНИЕ:</Anchor> <Anchor href="#" c="black" style={{ textDecoration: 'underline' }}>Скидки до 40%</Anchor> на выделенные работы до 31 декабря. Оставьте заявку сейчас!
      </Text>
      <ActionIcon
        variant="transparent"
        color="black"
        onClick={() => setIsVisible(false)}
        style={{         display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',}}
        aria-label="Закрыть баннер"
      >
        <IconX size={20} />
      </ActionIcon>
    </Box>
  );
}