// import { useState } from 'react'
// import {
//   Container,
//   Title,
//   Text,
//   Button,
//   Group,
//   TextInput,
//   Slider,
//   NumberInput,
//   Checkbox,
//   Box,
//   Anchor,
//   Alert,
// } from '@mantine/core'
// import { IconArrowRight, IconAlertCircle } from '@tabler/icons-react'
// import { IMaskInput } from 'react-imask'
// import { useForm } from '@mantine/form'

// export function CalculatorSection() {
//   const [step, setStep] = useState<1 | 2>(1)

//   // Стейты для первого шага
//   const [hasDesign, setHasDesign] = useState<'yes' | 'no' | 'have'>('yes')
//   const [repairType, setRepairType] = useState<string>('Косметический')
//   const [area, setArea] = useState<number | string>(50)

//   // Стейт для второго шага
//   const [phone, setPhone] = useState('')
//   const [phoneError, setPhoneError] = useState(false)
//   const [agreed, setAgreed] = useState(true)

//   // Опции для кнопок
//   const designOptions = [
//     { value: 'yes', label: 'Да' },
//     { value: 'no', label: 'Нет' },
//     { value: 'have', label: 'Проект есть' },
//   ]

//   const repairOptions = [
//     'Косметический',
//     'Эксклюзивный',
//     'Капитальный',
//     'Дизайнерский',
//     'Недорогой',
//   ]

//   const handleNext = () => {
//     setStep(2)
//   }

//   const handleSubmit = () => {
//     // Простейшая валидация на 11 цифр (или 10 без +7)
//     const digits = phone.replace(/\D/g, '')
//     if (digits.length < 11) {
//       setPhoneError(true)
//       return
//     }
//     setPhoneError(false)
//     alert('Заявка отправлена! Номер: ' + phone)
//   }

//   // Кастомные стили для желтоватых кнопок выбора
//   const customButtonStyle = (isActive: boolean) => ({
//     backgroundColor: isActive ? '#d3c4a3' : 'transparent', // Цвет как на скриншоте
//     color: isActive ? '#fff' : '#333',
//     border: '1px solid #d3c4a3',
//     borderRadius: '8px',
//     padding: '10px 20px',
//     cursor: 'pointer',
//     fontWeight: 500,
//     transition: 'all 0.2s',
//   })

//   return (
//     <Box py={60} style={{ backgroundColor: '#fcfcfc' }}>
//       <Container size="md">
//         {/* Основной контейнер с рамкой */}
//         <Box
//           p={{ base: 20, md: 40 }}
//           style={{
//             border: '1px solid #d3c4a3',
//             borderRadius: '16px',
//             backgroundColor: '#fff',
//             position: 'relative',
//           }}
//         >
//           <Title
//             order={2}
//             ta="center"
//             mb="xs"
//             style={{ textTransform: 'uppercase', fontWeight: 800 }}
//           >
//             Рассчитайте стоимость за 1 минуту
//           </Title>

//           {step === 1 ? (
//             <Text ta="center" c="dimmed" mb={50} fw={600} size="sm">
//               ШАГ №1 ИЗ 2
//             </Text>
//           ) : (
//             <Text ta="center" c="dimmed" mb={50} fw={600} size="sm">
//               ВАШ РАСЧЕТ №39841 — <span style={{ color: '#28a745' }}>ГОТОВ!</span>
//             </Text>
//           )}

//           {step === 1 ? (
//             // ================= ШАГ 1 =================
//             <Box maw={700} mx="auto">
//               <Group justify="space-between" align="flex-start" mb="xl">
//                 <Box>
//                   <Text fw={700} mb="sm">
//                     Потребуется ли дизайн-проект?
//                   </Text>
//                   <Group gap="sm">
//                     {designOptions.map((opt) => (
//                       <button
//                         key={opt.value}
//                         onClick={() => setHasDesign(opt.value as any)}
//                         style={customButtonStyle(hasDesign === opt.value)}
//                       >
//                         {opt.label}
//                       </button>
//                     ))}
//                   </Group>
//                 </Box>

//                 <Box>
//                   <Text fw={700} mb="sm">
//                     Вид ремонта
//                   </Text>
//                   <Group gap="sm" maw={300}>
//                     {repairOptions.map((opt) => (
//                       <button
//                         key={opt}
//                         onClick={() => setRepairType(opt)}
//                         style={customButtonStyle(repairType === opt)}
//                       >
//                         {opt}
//                       </button>
//                     ))}
//                   </Group>
//                 </Box>
//               </Group>

//               <Box mb={40} mt={40}>
//                 <Text fw={700} mb="sm">
//                   Площадь помещения
//                 </Text>
//                 <NumberInput
//                   value={area}
//                   onChange={setArea}
//                   rightSection={
//                     <Text size="sm" c="dimmed">
//                       м²
//                     </Text>
//                   }
//                   rightSectionWidth={40}
//                   max={300}
//                   min={20}
//                   mb="md"
//                   styles={{ input: { height: 48, fontSize: 18 } }}
//                 />
//                 <Slider
//                   value={Number(area) || 0}
//                   onChange={setArea}
//                   min={20}
//                   max={300}
//                   marks={[
//                     { value: 20, label: '20' },
//                     { value: 300, label: '300' },
//                   ]}
//                   color="#d3c4a3"
//                   styles={{
//                     thumb: { borderColor: '#d3c4a3', backgroundColor: '#d3c4a3' },
//                     track: { backgroundColor: '#e0e0e0' },
//                   }}
//                 />
//               </Box>

//               <Box ta="center" mt={50}>
//                 <Button
//                   onClick={handleNext}
//                   radius="xl"
//                   size="xl"
//                   style={{
//                     backgroundColor: '#c3ff00', // Ярко-салатовый
//                     color: '#000',
//                     fontWeight: 600,
//                     padding: '0 40px',
//                     '&:hover': { backgroundColor: '#b2e600' },
//                   }}
//                   rightSection={<IconArrowRight size={20} />}
//                 >
//                   Далее
//                 </Button>
//               </Box>
//             </Box>
//           ) : (
//             // ================= ШАГ 2 =================
//             <Box maw={500} mx="auto" ta="center">
//               <Title order={3} mb="md" style={{ fontSize: '1.2rem' }}>
//                 <Text span fw={700} size="xl">
//                   Введите контактный номер
//                 </Text>
//                 , чтобы получить
//                 <br />
//                 расчет стоимости в течение 5 минут!
//               </Title>

//               <Box mb="md" style={{ maxWidth: 320, margin: '0 auto' }}>
//                 {/* <TextInput
//                   size="lg"
//                   placeholder="+7 (___) ___-__-__"
//                   value={phone}
//                   onChange={(e) => {
//                     setPhone(e.currentTarget.value);
//                     if (phoneError) setPhoneError(false);
//                   }}
//                   error={phoneError}
//                   styles={{
//                     input: {
//                       height: 60,
//                       fontSize: 20,
//                       textAlign: 'center',
//                       borderColor: phoneError ? '#fa5252' : '#d3c4a3',
//                       borderRadius: '12px',
//                       '&:focus': { borderColor: phoneError ? '#fa5252' : '#d3c4a3' },
//                     },
//                   }}
//                   // Простая маска через IMaskInput можно реализовать через render или обертку,
//                   // но для простоты используем логику в onChange (или подключите react-imask правильно)
//                 /> */}
//                 <IMaskInput
//                   mask="+7 (000) 000-00-00"
//                   definitions={{
//                     '#': /[1-9]/,
//                   }}
//                   value={phone}
//                   unmask={true} // возвращает только цифры
//                   onAccept={(value: string) => {
//                     setPhone(value)
//                     if (phoneError) setPhoneError(false)
//                   }}
//                   placeholder="+7 (___) ___-__-__"
//                   style={{
//                     width: '100%',
//                     height: 60,
//                     fontSize: 20,
//                     textAlign: 'center',
//                     border: phoneError ? '1px solid #fa5252' : '1px solid #d3c4a3',
//                     borderRadius: '12px',
//                     outline: 'none',
//                   }}
//                 />
//                 {phoneError && (
//                   <Group justify="center" gap={4} mt={4} c="red">
//                     <IconAlertCircle size={14} />
//                     <Text size="xs">Заполните поле</Text>
//                   </Group>
//                 )}
//               </Box>

//               <Button
//                 onClick={handleSubmit}
//                 radius="xl"
//                 size="xl"
//                 mb="xl"
//                 disabled={!agreed}
//                 style={{
//                   backgroundColor: '#f5f5f5',
//                   color: '#999',
//                   fontWeight: 500,
//                   padding: '0 40px',
//                   border: 'none',
//                   cursor: agreed ? 'pointer' : 'not-allowed',
//                   '&:hover': { backgroundColor: agreed ? '#e0e0e0' : '#f5f5f5' },
//                 }}
//               >
//                 Узнать стоимость
//               </Button>

//               <Checkbox
//                 label={
//                   <Text size="sm" c="dimmed">
//                     Я согласен с{' '}
//                     <Anchor href="#" size="sm" c="dimmed" style={{ textDecoration: 'underline' }}>
//                       политикой обработки персональных данных
//                     </Anchor>
//                   </Text>
//                 }
//                 checked={agreed}
//                 onChange={(e) => setAgreed(e.currentTarget.checked)}
//                 styles={{
//                   input: { borderColor: '#d3c4a3', cursor: 'pointer' },
//                   label: { cursor: 'pointer' },
//                 }}
//               />
//             </Box>
//           )}
//         </Box>


//       </Container>
//     </Box>
//   )
// }


import { useState } from 'react'
import {
  Container,
  Title,
  Text,
  Button,
  Group,
  Slider,
  NumberInput,
  Checkbox,
  Box,
  Anchor,
} from '@mantine/core'
import { IconArrowRight, IconAlertCircle } from '@tabler/icons-react'
import { IMaskInput } from 'react-imask'

export function CalculatorSection() {
  const [step, setStep] = useState<1 | 2>(1)

  // Стейты для первого шага
  const [hasDesign, setHasDesign] = useState<'yes' | 'no' | 'have'>('yes')
  const [repairType, setRepairType] = useState<string>('Косметический')
  const [area, setArea] = useState<number | string>(50)

  // Стейт для второго шага
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState(false)
  const [agreed, setAgreed] = useState(true)

  // Опции для кнопок
  const designOptions = [
    { value: 'yes', label: 'Да' },
    { value: 'no', label: 'Нет' },
    { value: 'have', label: 'Проект есть' },
  ]

  const repairOptions = [
    'Косметический',
    'Эксклюзивный',
    'Капитальный',
    'Дизайнерский',
    'Недорогой',
  ]

  const handleNext = () => {
    setStep(2)
  }

  const handleSubmit = () => {
    // Простейшая валидация на 11 цифр (или 10 без +7)
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 11) {
      setPhoneError(true)
      return
    }
    setPhoneError(false)
    alert('Заявка отправлена! Номер: ' + phone)
  }

  // Кастомные стили для кнопок выбора (активный - темный, неактивный - светлый)
  const customButtonStyle = (isActive: boolean) => ({
    backgroundColor: isActive ? '#ff8066' : 'transparent',
    color: isActive ? '#fff' : '#333',
    border: '1px solid #ff8066',
    borderRadius: '8px',
    padding: '10px 20px',
    cursor: 'pointer',
    fontWeight: 500,
    transition: 'all 0.2s',
  })

  return (
    <Box py={60} style={{ backgroundColor: '#fcfcfc' }}>
      <Container size="md">
        {/* Основной контейнер с рамкой */}
        <Box
          p={{ base: 20, md: 40 }}
          style={{
            border: '1px solid #ff8066', // Изменен цвет рамки
            borderRadius: '16px',
            backgroundColor: '#fff',
            position: 'relative',
          }}
        >
          <Title
            order={2}
            ta="center"
            mb="xs"
            style={{ textTransform: 'uppercase', fontWeight: 800 }}
          >
            Рассчитайте стоимость за 1 минуту
          </Title>

          {step === 1 ? (
            <Text ta="center" c="dimmed" mb={50} fw={600} size="sm">
              ШАГ №1 ИЗ 2
            </Text>
          ) : (
            <Text ta="center" c="dimmed" mb={50} fw={600} size="sm">
              ВАШ РАСЧЕТ №39841 — <span style={{ color: '#ff8066' }}>ГОТОВ!</span>
            </Text>
          )}

          {step === 1 ? (
            // ================= ШАГ 1 =================
            <Box maw={700} mx="auto">
              <Group justify="space-between" align="flex-start" mb="xl">
                <Box>
                  <Text fw={700} mb="sm">
                    Потребуется ли дизайн-проект?
                  </Text>
                  <Group gap="sm">
                    {designOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setHasDesign(opt.value as any)}
                        style={customButtonStyle(hasDesign === opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </Group>
                </Box>

                <Box>
                  <Text fw={700} mb="sm">
                    Вид ремонта
                  </Text>
                  <Group gap="sm" maw={300}>
                    {repairOptions.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setRepairType(opt)}
                        style={customButtonStyle(repairType === opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </Group>
                </Box>
              </Group>

              <Box mb={40} mt={40}>
                <Text fw={700} mb="sm">
                  Площадь помещения
                </Text>
                <NumberInput
                  value={area}
                  onChange={setArea}
                  rightSection={
                    <Text size="sm" c="dimmed">
                      м²
                    </Text>
                  }
                  rightSectionWidth={40}
                  max={300}
                  min={20}
                  mb="md"
                  styles={{ input: { height: 48, fontSize: 18 } }}
                />
                <Slider
                  value={Number(area) || 0}
                  onChange={setArea}
                  min={20}
                  max={300}
                  marks={[
                    { value: 20, label: '20' },
                    { value: 300, label: '300' },
                  ]}
                  color="#ff8066" // Изменен цвет ползунка
                  styles={{
                    thumb: { borderColor: '#ff8066', backgroundColor: '#ff8066' },
                    track: { backgroundColor: '#e0e0e0' },
                  }}
                />
              </Box>

              <Box ta="center" mt={50}>
                <Button
                  onClick={handleNext}
                  radius="xl"
                  size="xl"
                  style={{
                    backgroundColor: '#ff8066',
                    color: '#fff',
                    fontWeight: 600,
                    padding: '0 40px',
                    transition: 'background-color 0.2s ease',
                  }}
                  styles={{
                    root: {
                      '&:hover': {
                        backgroundColor: '#c34a36',
                      },
                    },
                  }}
                  rightSection={<IconArrowRight size={20} />}
                >
                  Далее
                </Button>
              </Box>
            </Box>
          ) : (
            // ================= ШАГ 2 =================
            <Box maw={500} mx="auto" ta="center">
              <Title order={3} mb="md" style={{ fontSize: '1.2rem' }}>
                <Text span fw={700} size="xl">
                  Введите контактный номер
                </Text>
                , чтобы получить
                <br />
                расчет стоимости в течение 5 минут!
              </Title>

              <Box mb="md" style={{ maxWidth: 320, margin: '0 auto' }}>
                <IMaskInput
                  mask="+7 (000) 000-00-00"
                  definitions={{
                    '#': /[1-9]/,
                  }}
                  value={phone}
                  unmask={true}
                  onAccept={(value: string) => {
                    setPhone(value)
                    if (phoneError) setPhoneError(false)
                  }}
                  placeholder="+7 (___) ___-__-__"
                  style={{
                    width: '100%',
                    height: 60,
                    fontSize: 20,
                    textAlign: 'center',
                    border: phoneError ? '1px solid #fa5252' : '1px solid #ff8066',
                    borderRadius: '12px',
                    outline: 'none',
                  }}
                />
                {phoneError && (
                  <Group justify="center" gap={4} mt={4} c="red">
                    <IconAlertCircle size={14} />
                    <Text size="xs">Заполните поле</Text>
                  </Group>
                )}
              </Box>

              <Button
                onClick={handleSubmit}
                radius="xl"
                size="xl"
                mb="xl"
                disabled={!agreed}
                style={{
                  backgroundColor: agreed ? '#ff8066' : '#f5f5f5', // Активный цвет, если согласен
                  color: agreed ? '#fff' : '#999',
                  fontWeight: 500,
                  padding: '0 40px',
                  border: 'none',
                  cursor: agreed ? 'pointer' : 'not-allowed',
                  transition: 'background-color 0.2s ease',
                }}
                styles={{
                  root: {
                    '&:hover': {
                      backgroundColor: agreed ? '#ff8066' : '#f5f5f5',
                    },
                  },
                }}
              >
                Узнать стоимость
              </Button>

              <Checkbox
                label={
                  <Text size="sm" c="dimmed">
                    Я согласен с{' '}
                    <Anchor href="#" size="sm" c="dimmed" style={{ textDecoration: 'underline' }}>
                      политикой обработки персональных данных
                    </Anchor>
                  </Text>
                }
                checked={agreed}
                onChange={(e) => setAgreed(e.currentTarget.checked)}
                styles={{
                  input: { 
                    borderColor: '#ff8066', 
                    cursor: 'pointer',
                    '&:checked': { backgroundColor: '#ff8066' }
                  },
                  label: { cursor: 'pointer' },
                }}
              />
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  )
}
