import {
  Container,
  Title,
  SimpleGrid,
  Card,
  Image,
  Text,
  Badge,
  Group,
  Button,
  Flex,
} from '@mantine/core'
import { background } from 'storybook/theming'

const projects = [
  {
    id: 1,
    src: '/projects/1.jpg',
    title: 'Ремонт квартиры для семьи с ребенком',
    area: '55 м²',
    rooms: 2,
    type: 'Капитальный',
  },
  {
    id: 2,
    src: '/projects/2.jpg',
    title: 'Ремонт квартиры с круговой планировкой',
    area: '48 м²',
    rooms: 2,
    type: 'Капитальный',
  },
  {
    id: 3,
    src: '/projects/3.jpg',
    title: 'Ремонт не большой квартиры 42 кв м',
    area: '42 м²',
    rooms: 1,
    type: 'Дизайнерский',
  },
]

export function PortfolioSection() {
  return (
    <div style={{ backgroundColor: '#f8f9fa', paddingTop: '0px', paddingBottom: '0px' }}>
      <Container size="xl" py={80}>
        <Title order={2} ta="center" mb={50} c="#242424">
          Наше портфолио реализованных интерьеров
        </Title>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          {projects.map((project) => (
            <Card
              key={project.id}
              shadow="sm"
              // padding="lg"
              radius="md"
              style={{ transition: 'all 0.2s ease' }}
              styles={{
                root: {
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(255, 128, 102, 0.15)',
                    borderColor: '#ff8066',
                    transform: 'translateY(-4px)',
                  },
                },
              }}
            >

                <Card.Section>
                  <Image
                    // Обновил цвета плейсхолдера под новую палитру
                    src={project.src}
                    height={200}
                    alt={project.title}
                  />
                </Card.Section>
                <Group justify="space-between" mt="md" mb="xs" align="flex-start">
                  <Text fw={700} style={{ flex: 1, paddingRight: '10px' }}>
                    {project.title}
                  </Text>
                  <Badge
                    variant="light"
                    style={{
                      backgroundColor: 'rgba(255, 128, 102, 0.15)',
                      color: '#fff',
                    }}
                  >
                    {project.type}
                  </Badge>
                </Group>
                <Text size="sm" c="dimmed">
                  Площадь: {project.area} | Комнат: {project.rooms}
                </Text>
                <Button
                  c="white"
                  color="rgba(255, 128, 102)"
                  variant="light"
                  fullWidth
                  mt="md"
                  radius="md"
                  style={{
                    color: '#fff',
                  }}
                >
                  Подробнее
                </Button>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </div>
  )
}
