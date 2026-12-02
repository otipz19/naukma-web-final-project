import { Alert, Button, Stack, Text } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { getErrorMessage } from './getErrorMessage';

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <Alert color="red" title="Не вдалося завантажити дані" icon={<IconAlertCircle />}>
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
