import { Button, Stack, Text, Title } from '@mantine/core';
import { Link, useRouteError } from 'react-router';
import { paths } from '../app/paths';

export function RouteErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <Stack component="section" align="flex-start">
      <Title order={1}>Щось пішло не так</Title>
      <Text>Спробуйте оновити сторінку. Якщо помилка повториться, поверніться пізніше.</Text>
      <Button component={Link} to={paths.home}>
        На головну
      </Button>
    </Stack>
  );
}
