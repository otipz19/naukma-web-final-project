import type { ReactNode } from 'react';
import type { UIMatch } from 'react-router';

export interface BreadcrumbHandle {
  breadcrumb: ReactNode;
}

export function breadcrumb(label: ReactNode): BreadcrumbHandle {
  return { breadcrumb: label };
}

export function hasBreadcrumb(match: UIMatch): match is UIMatch<unknown, BreadcrumbHandle> {
  const { handle } = match;
  return typeof handle === 'object' && handle !== null && 'breadcrumb' in handle;
}
