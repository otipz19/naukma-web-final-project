import { Button, Group, Paper, SimpleGrid, Stack, TextInput, Textarea, Title } from '@mantine/core';
import { isEmail, isNotEmpty, useForm } from '@mantine/form';
import type { OrderCustomer } from '../../types/order';
import { ErrorState } from '../feedback/ErrorState';

interface OrderFormProps {
  isSubmitting: boolean;
  submitError: unknown;
  onSubmit: (customer: OrderCustomer) => void;
}

export function OrderForm({ isSubmitting, submitError, onSubmit }: OrderFormProps) {
  const form = useForm<OrderCustomer>({
    mode: 'uncontrolled',
    initialValues: { name: '', email: '', address: '', comment: '' },
    validateInputOnBlur: true,
    validate: {
      name: isNotEmpty("Вкажіть ім'я"),
      email: isEmail('Некоректна електронна пошта'),
      address: isNotEmpty('Вкажіть адресу доставки'),
    },
  });

  return (
    <Paper withBorder p="lg">
      <form noValidate onSubmit={form.onSubmit(onSubmit)}>
        <Stack>
          <Title order={2} size="h3">
            Оформлення замовлення
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <TextInput
              label="Ім'я та прізвище"
              withAsterisk
              autoComplete="name"
              key={form.key('name')}
              {...form.getInputProps('name')}
            />
            <TextInput
              label="Електронна пошта"
              type="email"
              withAsterisk
              autoComplete="email"
              key={form.key('email')}
              {...form.getInputProps('email')}
            />
            <TextInput
              label="Адреса доставки"
              placeholder="Місто, вулиця, будинок або відділення пошти"
              withAsterisk
              autoComplete="street-address"
              key={form.key('address')}
              {...form.getInputProps('address')}
            />
          </SimpleGrid>
          <Textarea
            label="Коментар до замовлення"
            autosize
            minRows={2}
            key={form.key('comment')}
            {...form.getInputProps('comment')}
          />
          {submitError !== null && (
            <ErrorState error={submitError} title="Не вдалося оформити замовлення" />
          )}
          <Group justify="flex-end">
            <Button type="submit" loading={isSubmitting} size="md">
              Підтвердити замовлення
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
}
