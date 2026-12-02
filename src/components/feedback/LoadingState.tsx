import { Center, Loader } from '@mantine/core';

export function LoadingState() {
  return (
    <Center py="xl" role="status" aria-label="Завантаження">
      <Loader />
    </Center>
  );
}
