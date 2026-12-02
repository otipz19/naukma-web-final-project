import type { ReactNode } from 'react';
import type { UIMatch } from 'react-router';

export interface BreadcrumbHandle {
  breadcrumb: {
    label: ReactNode;
    to?: string;
  };
}

export function breadcrumb(label: ReactNode, to?: string): BreadcrumbHandle {
  return { breadcrumb: { label, to } };
}

export function hasBreadcrumb(match: UIMatch): match is UIMatch<unknown, BreadcrumbHandle> {
  const { handle } = match;
  return typeof handle === 'object' && handle !== null && 'breadcrumb' in handle;
}
