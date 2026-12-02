import { AppShell, Container } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useId } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { PageBreadcrumbs } from '../components/breadcrumbs/PageBreadcrumbs';
import { MobileMenu } from '../components/navigation/MobileMenu';
import { SiteHeader } from '../components/header/SiteHeader';

const HEADER_HEIGHT = 64;

export function RootLayout() {
  const [isMenuOpen, menu] = useDisclosure();
  const mobileMenuId = useId();

  return (
    <AppShell
      header={{ height: HEADER_HEIGHT }}
      navbar={{
        width: 300,
        breakpoint: 'md',
        collapsed: { desktop: true, mobile: !isMenuOpen },
      }}
    >
      <AppShell.Header>
        <SiteHeader
          isMenuOpen={isMenuOpen}
          mobileMenuId={mobileMenuId}
          onMenuToggle={menu.toggle}
          onNavigate={menu.close}
        />
      </AppShell.Header>
      <AppShell.Navbar id={mobileMenuId}>
        <MobileMenu onNavigate={menu.close} />
      </AppShell.Navbar>
      <AppShell.Main>
        <Container size="lg" py="lg">
          <PageBreadcrumbs />
          <Outlet />
        </Container>
      </AppShell.Main>
      <ScrollRestoration />
    </AppShell>
  );
}
