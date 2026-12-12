import { useState, useEffect } from 'react';
import { IconArrowLeft, IconX, IconRuler, IconMapPin } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  Text,
  Button,
  Box,
  Group,
  SimpleGrid,
  Paper,
  rem,
  Image,
  Modal,
  Badge,
  Flex,
  ScrollArea,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ScrollReveal } from '../ScrollRevealProps/ScrollRevealProps';

// Типы данных
type Project = {
  id: number;
  title: string;
  category: string;
  area: string;
  location: string;
  img: string;
  description: string;
  gallery: string[];
};

// Данные проектов (замените картинки на свои)
const projects: Project[] = [
  {
    id: 1,
    title: 'Квартира 120 м²',
    category: 'Квартиры',
    area: '120 м²',
    location: 'ЖК Аллея Парк',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    description:
      'Дизайнерский ремонт с перепланировкой. Использованы натуральные материалы, скрытые двери и трековое освещение.',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 2,
    title: 'Вилла 450 м²',
    category: 'Дома',
    area: '450 м²',
    location: 'Хоста, Сочи',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
    description:
      'Ремонт премиум-класса с панорамным остеклением. Интеграция умного дома и системы климат-контроля.',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 3,
    title: 'Квартира 85 м²',
    category: 'Квартиры',
    area: '85 м²',
    location: 'ЖК Сочи Парк',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    description:
      'Современный минимализм. Встроенная кухня, зонирование гостиной и спальни, магнитное освещение.',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 4,
    title: 'Дом 230 м²',
    category: 'Дома',
    area: '230 м²',
    location: 'Красная Поляна',
    img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    description: 'Шале в горах. Отделка деревом, камин, панорамные окна с видом на горы.',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 5,
    title: 'Офис 200 м²',
    category: 'Коммерция',
    area: '200 м²',
    location: 'Бизнес-центр',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    description:
      'Ремонт офиса в скандинавском стиле. Открытое пространство, переговорные комнаты, звукоизоляция.',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 6,
    title: 'Квартира 55 м²',
    category: 'Квартиры',
    area: '55 м²',
    location: 'ЖК Измайловский',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    description:
      'Ремонт для сдачи в аренду. Оптимизация бюджета без потери качества, светлые тона.',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    ],
  },
];

const categories = ['Все', 'Квартиры', 'Дома', 'Коммерция'];

export function Portfolio() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Все');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [opened, { open, close }] = useDisclosure(false);

  // Скролл наверх при загрузке
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Фильтрация
  const filteredProjects =
    activeCategory === 'Все' ? projects : projects.filter((p) => p.category === activeCategory);

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
    open();
  };

  return (
    <Box py={{ base: 120, md: 120 }} style={{ backgroundColor: '#e3d8d8', minHeight: '100vh' }}>
      <Container size="xl" style={{ maxWidth: rem(1200) }}>
        {/* Кнопка На главную */}
        <Flex justify="flex-start" mb="xl">
          <Button
            variant="default"
            radius="xl"
            onClick={() => navigate('/')}
            leftSection={<IconArrowLeft size={18} />}
            style={{
              backgroundColor: '#fff',
              borderColor: '#eee',
              color: '#242424',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'all 0.2s',
              '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transform: 'translateY(-1px)' },
            }}
          >
            На главную
          </Button>
        </Flex>

        {/* Заголовок */}
        <ScrollReveal delay={0.1}>
          <Box ta="center" mb={60}>
            <Text fz="sm" tt="uppercase" style={{ letterSpacing: '0.2em' }} c="#242424" mb="xs">
              Портфолио
            </Text>
            <Title
              order={2}
              c="#242424"
              fz={{ base: rem(32), md: rem(48) }}
              fw={700}
              lh={1.2}
              style={{ wordBreak: 'break-word', fontFamily: "'Nautilus', cursive" }}
            >
              Реализованные проекты
            </Title>
            <Text c="#242424" maw={600} mx="auto" mt="md" fz="lg" lh={1.6}>
              Более 100 объектов в Сочи и Краснодарском крае. Каждый проект — это уникальное решение
              задач клиента.
            </Text>
          </Box>
        </ScrollReveal>

        {/* Фильтры */}
        <ScrollReveal delay={0.15}>
          <Group justify="center" gap="md" mb="xl">
            {categories.map((cat) => (
              <Button
                key={cat}
                radius="xl"
                variant={activeCategory === cat ? 'filled' : 'outline'}
                onClick={() => setActiveCategory(cat)}
                style={{
                  backgroundColor: activeCategory === cat ? '#242424' : 'transparent',
                  borderColor: 'rgba(36,36,36,0.2)',
                  color: activeCategory === cat ? '#fff' : '#242424',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
                styles={{
                  root: {
                    '&:hover': {
                      backgroundColor: activeCategory === cat ? '#242424' : 'rgba(36,36,36,0.05)',
                    },
                  },
                }}
              >
                {cat}
              </Button>
            ))}
          </Group>
        </ScrollReveal>

        {/* Сетка проектов */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={0.2 + index * 0.1}>
              <Box
                style={{
                  position: 'relative',
                  height: '350px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 12px 32px -8px rgba(16, 24, 40, 0.15)',
                  transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                }}
                onClick={() => handleOpenProject(project)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 24px 48px -12px rgba(16, 24, 40, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 12px 32px -8px rgba(16, 24, 40, 0.15)';
                }}
              >
                <img
                  src={project.img}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />

                {/* Плашка с информацией */}
                <Box
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                    backgroundColor: 'rgba(36, 36, 36, 0.85)',
                    backdropFilter: 'blur(8px)',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <Badge color="#ff8066" variant="filled" size="sm" mb="xs">
                    {project.category}
                  </Badge>
                  <Text fz="lg" fw={600} c="#fff" mb={4} lineClamp={1}>
                    {project.title}
                  </Text>
                  <Group gap="xs" c="rgba(255, 255, 255, 0.7)">
                    <IconMapPin size={14} />
                    <Text fz="xs">{project.location}</Text>
                  </Group>
                </Box>
              </Box>
            </ScrollReveal>
          ))}
        </SimpleGrid>
      </Container>

      {/* Модальное окно с проектом */}
      <Modal
        opened={opened}
        onClose={close}
        size="xl"
        radius="md"
        padding={0}
        withCloseButton={false}
        styles={{
          body: { padding: 0 },
          content: { backgroundColor: '#f4f4f4' },
        }}
      >
        {selectedProject && (
          <Box>
            {/* Обложка в модалке */}
            <Box style={{ position: 'relative', height: '300px' }}>
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <Button
                onClick={close}
                variant="default"
                radius="xl"
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  backgroundColor: 'rgba(255,255,255,0.8)',
                  backdropFilter: 'blur(4px)',
                  color: '#242424',
                  padding: '0 20px',
                }}
                leftSection={<IconX size={16} />}
              >
                Закрыть
              </Button>
            </Box>

            {/* Контент модалки */}
            <Box p="xl">
              <Title order={2} c="#242424" mb="xs">
                {selectedProject.title}
              </Title>
              <Group gap="lg" mb="lg">
                <Group gap="xs">
                  <IconRuler size={18} color="#ff8066" />
                  <Text fw={500} c="dimmed">
                    {selectedProject.area}
                  </Text>
                </Group>
                <Group gap="xs">
                  <IconMapPin size={18} color="#ff8066" />
                  <Text fw={500} c="dimmed">
                    {selectedProject.location}
                  </Text>
                </Group>
              </Group>

              <Text c="#242424" size="md" lh={1.6} mb="xl">
                {selectedProject.description}
              </Text>

              {/* Галерея */}
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                {selectedProject.gallery.map((img, i) => (
                  <Image key={i} src={img} radius="md" alt={`Фото ${i + 1}`} />
                ))}
              </SimpleGrid>
            </Box>
          </Box>
        )}
      </Modal>
    </Box>
  );
}
