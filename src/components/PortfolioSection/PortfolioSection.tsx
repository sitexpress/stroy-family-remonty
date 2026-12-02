import { Container, Title, SimpleGrid, Card, Image, Text, Badge, Group, Button } from '@mantine/core';

const projects = [
  { id: 1, title: 'Ремонт для семьи с ребенком', area: '55 м²', rooms: 2, type: 'Капитальный' },
  { id: 2, title: 'Ремонт квартиры с круговой планировкой', area: '48 м²', rooms: 2, type: 'Капитальный' },
  { id: 3, title: 'Ремонт квартиры 42 кв м', area: '42 м²', rooms: 1, type: 'Дизайнерский' },
];

export function PortfolioSection() {
  return (
    <Container size="xl" py={80}>
      <Title order={2} ta="center" mb={50}>Наше портфолио реализованных интерьеров</Title>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {projects.map((project) => (
          <Card 
            key={project.id} 
            shadow="sm" 
            padding="lg" 
            radius="md" 
            withBorder
            style={{ transition: 'all 0.2s ease' }}
            styles={{
              root: {
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(255, 128, 102, 0.15)',
                  borderColor: '#ff8066',
                  transform: 'translateY(-4px)',
                }
              }
            }}
          >
            <Card.Section>
              <Image
                // Обновил цвета плейсхолдера под новую палитру
                src={`https://placehold.co/600x400/ff8066/ffffff?text=Project+${project.id}`}
                height={200}
                alt={project.title}
              />
            </Card.Section>
            <Group justify="space-between" mt="md" mb="xs" align="flex-start">
              <Text fw={500} style={{ flex: 1, paddingRight: '10px' }}>{project.title}</Text>
              <Badge 
                variant="light" 
                style={{ 
                  backgroundColor: 'rgba(255, 128, 102, 0.15)', 
                  color: '#c34a36' 
                }}
              >
                {project.type}
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              Площадь: {project.area} | Комнат: {project.rooms}
            </Text>
            <Button 
              variant="light" 
              fullWidth 
              mt="md" 
              radius="md"
              style={{ 
                backgroundColor: 'rgba(255, 128, 102, 0.1)',
                color: '#c34a36',
                transition: 'all 0.2s ease',
              }}
              styles={{
                root: {
                  '&:hover': {
                    backgroundColor: '#c34a36',
                    color: '#fff'
                  }
                }
              }}
            >
              Подробнее
            </Button>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  );
}