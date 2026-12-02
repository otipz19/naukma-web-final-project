import { Button, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';
import { Link } from 'react-router';
import { paths } from '../../app/paths';

interface OrderSuccessProps {
  orderId: string;
}

export function OrderSuccess({ orderId }: OrderSuccessProps) {
  return (
    <Stack align="center" gap="sm" py="xl" ta="center" role="status">
      <ThemeIcon color="green" variant="light" size={56} radius="xl">
        <IconCheck size={32} />
      </ThemeIcon>
      <Title order={2}>Дякуємо за замовлення!</Title>
      <Text>Номер замовлення: {orderId}</Text>
      <Text c="dimmed" size="sm">
        Ми надішлемо підтвердження на вашу електронну пошту.
      </Text>
      <Button component={Link} to={paths.catalog} variant="light" mt="sm">
        Повернутися до каталогу
      </Button>
    </Stack>
  );
}
