// import {
//   Container,
//   Title,
//   Text,
//   SimpleGrid,
//   Card,
//   Group,
//   Avatar,
//   Rating,
//   Blockquote,
//   Stack,
// } from '@mantine/core';
// import { IconQuote } from '@tabler/icons-react';

// const reviews = [
//   {
//     id: 1,
//     name: 'Анна К.',
//     object: 'ЖК «Измайловский 11», 137 м²',
//     rating: 5,
//     text: 'Заказывали дизайнерский ремонт под ключ. Очень довольны результатом: смета не выросла ни на рубль, все сроки соблюдены. Прораб Владимир всегда на связи, присылал видео-отчёты. Отдельное спасибо дизайнеру за продуманное хранение и свет.',
//   },
//   {
//     id: 2,
//     name: 'Дмитрий С.',
//     object: 'Евротрёшка, 55 м²',
//     rating: 5,
//     text: 'Выбирали компанию по портфолио — у Stroy Family много реальных объектов в элитных ЖК. Понравилось, что цена фиксируется в договоре. Работы по ГОСТ, мастера аккуратные. Ремонт закончили даже чуть раньше срока.',
//   },
//   {
//     id: 3,
//     name: 'Мария и Сергей',
//     object: 'Квартира 48 м², круговая планировка',
//     rating: 4,
//     text: 'Сложная планировка с круговым обходом — не каждая бригада берётся. Здесь предложили несколько решений по зонированию, помогли с материалами. Единственный минус — пришлось подождать поставку плитки, но менеджер предупредил заранее.',
//   },
//   {
//     id: 4,
//     name: 'Ольга В.',
//     object: 'Студия 38 м²',
//     rating: 5,
//     text: 'Делали ремонт по нашему готовому дизайн-проекту. Взяли фиксированную стоимость работ, всё прозрачно: смета, этапы, приёмка. Видео-отчёты с объекта — очень удобно, когда живёшь в другом городе.',
//   },
//   {
//     id: 5,
//     name: 'Игорь П.',
//     object: 'Квартира 60 м² для семьи',
//     rating: 5,
//     text: 'Отличная команда. Отдельно отмечу собственный склад материалов — не было простоев из-за задержек поставок. Качество штукатурки и плитки на высоте, приёмка прошла без замечаний.',
//   },
//   {
//     id: 6,
//     name: 'Екатерина Л.',
//     object: 'Квартира 42 м²',
//     rating: 5,
//     text: 'Понравился подход: сначала интервью, потом коллаж и только затем ремонт. Учли привычки семьи, хранение и сценарии света. Живём уже полгода — всё удобно и ничего не скрипит. Рекомендую.',
//   },
// ];

// export function ReviewsSection() {
//   return (
//     <div style={{ backgroundColor: '#f8f9fa', paddingTop: '80px', paddingBottom: '80px' }}>
//       <Container size="xl">
//         <Title order={2} ta="center" mb="xs">
//           Отзывы клиентов о работе с Domeo
//         </Title>
//         <Text ta="center" c="dimmed" mb={50} maw={700} mx="auto">
//           Реальные впечатления заказчиков о дизайнерском ремонте квартир под ключ: сроки, смета,
//           качество работ и сопровождение на объекте.
//         </Text>

//         <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
//           {reviews.map((review) => (
//             <Card key={review.id} shadow="sm" padding="lg" radius="md" withBorder>
//               <Group justify="space-between" mb="md">
//                 <Group gap="sm">
//                   <Avatar color="domeo-teal" radius="xl">
//                     {review.name.charAt(0)}
//                   </Avatar>
//                   <Stack gap={0}>
//                     <Text fw={600} size="sm">{review.name}</Text>
//                     <Text size="xs" c="dimmed">{review.object}</Text>
//                   </Stack>
//                 </Group>
//                 <Rating value={review.rating} readOnly size="sm" color="domeo-teal" />
//               </Group>

//               <Blockquote
//                 cite={`— ${review.name}`}
//                 icon={<IconQuote size={18} />}
//                 color="domeo-teal"
//                 mt="xs"
//               >
//                 {review.text}
//               </Blockquote>
//             </Card>
//           ))}
//         </SimpleGrid>
//       </Container>
//     </div>
//   );
// }


import {
  Container,
  Title,
  Text,
  SimpleGrid,
  Card,
  Group,
  Avatar,
  Rating,
  Blockquote,
  Stack,
} from '@mantine/core';
import { IconQuote } from '@tabler/icons-react';

const reviews = [
  {
    id: 1,
    name: 'Анна К.',
    object: 'ЖК «Измайловский 11», 137 м²',
    rating: 5,
    text: 'Заказывали дизайнерский ремонт под ключ. Очень довольны результатом: смета не выросла ни на рубль, все сроки соблюдены. Прораб Владимир всегда на связи, присылал видео-отчёты. Отдельное спасибо дизайнеру за продуманное хранение и свет.',
  },
  {
    id: 2,
    name: 'Дмитрий С.',
    object: 'Евротрёшка, 55 м²',
    rating: 5,
    text: 'Выбирали компанию по портфолио — у Stroy Family много реальных объектов в элитных ЖК. Понравилось, что цена фиксируется в договоре. Работы по ГОСТ, мастера аккуратные. Ремонт закончили даже чуть раньше срока.',
  },
  {
    id: 3,
    name: 'Мария и Сергей',
    object: 'Квартира 48 м², круговая планировка',
    rating: 4,
    text: 'Сложная планировка с круговым обходом — не каждая бригада берётся. Здесь предложили несколько решений по зонированию, помогли с материалами. Единственный минус — пришлось подождать поставку плитки, но менеджер предупредил заранее.',
  },
  {
    id: 4,
    name: 'Ольга В.',
    object: 'Студия 38 м²',
    rating: 5,
    text: 'Делали ремонт по нашему готовому дизайн-проекту. Взяли фиксированную стоимость работ, всё прозрачно: смета, этапы, приёмка. Видео-отчёты с объекта — очень удобно, когда живёшь в другом городе.',
  },
  {
    id: 5,
    name: 'Игорь П.',
    object: 'Квартира 60 м² для семьи',
    rating: 5,
    text: 'Отличная команда. Отдельно отмечу собственный склад материалов — не было простоев из-за задержек поставок. Качество штукатурки и плитки на высоте, приёмка прошла без замечаний.',
  },
  {
    id: 6,
    name: 'Екатерина Л.',
    object: 'Квартира 42 м²',
    rating: 5,
    text: 'Понравился подход: сначала интервью, потом коллаж и только затем ремонт. Учли привычки семьи, хранение и сценарии света. Живём уже полгода — всё удобно и ничего не скрипит. Рекомендую.',
  },
];

export function ReviewsSection() {
  return (
    <div style={{ backgroundColor: '#f8f9fa', paddingTop: '80px', paddingBottom: '80px' }}>
      <Container size="xl">
        <Title order={2} ta="center" mb="xs">
          Отзывы клиентов о работе с Stroy Family
        </Title>
        <Text ta="center" c="dimmed" mb={50} maw={700} mx="auto">
          Реальные впечатления заказчиков о дизайнерском ремонте квартир под ключ: сроки, смета,
          качество работ и сопровождение на объекте.
        </Text>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {reviews.map((review) => (
            <Card key={review.id} shadow="sm" padding="lg" radius="md" withBorder>
              <Group justify="space-between" mb="md">
                <Group gap="sm">
                  {/* Заменил цвет аватара на #ff8066 */}
                  <Avatar color="#ff8066" radius="xl">
                    {review.name.charAt(0)}
                  </Avatar>
                  <Stack gap={0}>
                    <Text fw={600} size="sm">{review.name}</Text>
                    <Text size="xs" c="dimmed">{review.object}</Text>
                  </Stack>
                </Group>
                {/* Заменил цвет звезд рейтинга на #ff8066 */}
                <Rating value={review.rating} readOnly size="sm" color="#ff8066" />
              </Group>

              <Blockquote
                cite={`— ${review.name}`}
                icon={<IconQuote size={18} />}
                color="#ff8066"
                mt="xs"
              >
                {review.text}
              </Blockquote>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </div>
  );
}