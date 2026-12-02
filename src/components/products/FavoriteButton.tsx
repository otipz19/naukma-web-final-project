import { ActionIcon } from '@mantine/core';
import { IconHeart, IconHeartFilled } from '@tabler/icons-react';
import { useIsFavorite, useToggleFavorite } from '../../stores/favoritesStore';

interface FavoriteButtonProps {
  productId: string;
}

export function FavoriteButton({ productId }: FavoriteButtonProps) {
  const isFavorite = useIsFavorite(productId);
  const toggleFavorite = useToggleFavorite();

  return (
    <ActionIcon
      variant="subtle"
      color="red"
      size="lg"
      aria-label={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
      aria-pressed={isFavorite}
      onClick={() => toggleFavorite(productId)}
    >
      {isFavorite ? <IconHeartFilled size={22} /> : <IconHeart size={22} />}
    </ActionIcon>
  );
}
