import { Button, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router';
import { paths } from '../app/paths';

export function NotFoundPage() {
  return (
    <Stack component="section" align="flex-start">
      <Title order={1}>Сторінку не знайдено</Title>
      <Text>Можливо, її було видалено або адресу введено з помилкою.</Text>
      <Button component={Link} to={paths.home}>
        На головну
      </Button>
    </Stack>
  );
}
