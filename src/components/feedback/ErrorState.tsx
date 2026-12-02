import { Alert, Button, Stack, Text } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { getErrorMessage } from './getErrorMessage';

interface ErrorStateProps {
  error: unknown;
  title?: string;
  onRetry?: () => void;
}

export function ErrorState({
  error,
  title = 'Не вдалося завантажити дані',
  onRetry,
}: ErrorStateProps) {
  return (
    <Alert color="red" title={title} icon={<IconAlertCircle />}>
      <Stack align="flex-start" gap="sm">
        <Text size="sm">{getErrorMessage(error)}</Text>
        {onRetry && (
          <Button variant="light" color="red" size="xs" onClick={onRetry}>
            Спробувати ще раз
          </Button>
        )}
      </Stack>
    </Alert>
  );
}
