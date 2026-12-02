import { useState } from 'react';
import { Paper, Text, Button, Anchor, Group } from '@mantine/core';

export function CookieBanner() {
  const [isAccepted, setIsAccepted] = useState(false);

  if (isAccepted) return null;

  return (
    <Paper
      shadow="xl"
      p="md"
      radius="md"
      style={{
        position: 'fixed',
        bottom: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        backgroundColor: '#fff',
        maxWidth: 600,
        width: 'calc(100% - 40px)',
      }}
    >
      <Group justify="space-between" wrap="nowrap" align="center">
        <Text size="sm" c="dimmed">
          Мы используем <Anchor href="#" c="dimmed" style={{ textDecoration: 'underline' }}>файлы cookie</Anchor>, чтобы сайт был удобнее для вас.
        </Text>
        <Button 
          variant="default" 
          size="sm" 
          onClick={() => setIsAccepted(true)}
          style={{ backgroundColor: '#e8ddc9', border: 'none', color: '#333', flexShrink: 0 }}
        >
          Принять
        </Button>
      </Group>
    </Paper>
  );
}