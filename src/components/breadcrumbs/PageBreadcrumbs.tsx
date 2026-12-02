import { Anchor, Box, Breadcrumbs, Text } from '@mantine/core';
import { Link, useMatches } from 'react-router';
import { hasBreadcrumb } from './breadcrumbHandle';
import styles from './PageBreadcrumbs.module.scss';

export function PageBreadcrumbs() {
  const crumbs = useMatches()
    .filter(hasBreadcrumb)
    .map(({ id, pathname, handle }) => ({
      id,
      label: handle.breadcrumb.label,
      to: handle.breadcrumb.to ?? pathname,
    }));

  if (crumbs.length < 2) {
    return null;
  }

  const lastIndex = crumbs.length - 1;

  return (
    <Box component="nav" aria-label="Навігаційний ланцюжок" mb="lg">
      <Breadcrumbs separatorMargin="xs" classNames={{ breadcrumb: styles.breadcrumb }}>
        {crumbs.map(({ id, label, to }, index) =>
          index === lastIndex ? (
            <Text key={id} size="sm" c="dimmed" aria-current="page">
              {label}
            </Text>
          ) : (
            <Anchor key={id} component={Link} to={to} size="sm">
              {label}
            </Anchor>
          ),
        )}
      </Breadcrumbs>
    </Box>
  );
}
