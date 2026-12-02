import { ApiError, NetworkError } from '../../api/errors';

export function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return "Не вдалося з'єднатися з сервером. Перевірте підключення до інтернету.";
  }

  if (error instanceof ApiError) {
    if (error.isNotFound) {
      return 'Запитані дані не знайдено.';
    }
    if (!error.isClientError) {
      return 'Сервер тимчасово недоступний. Спробуйте пізніше.';
    }
  }

  return 'Сталася неочікувана помилка.';
}
