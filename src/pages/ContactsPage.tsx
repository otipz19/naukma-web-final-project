import { SimpleGrid, Title } from '@mantine/core';
import { ContactDetails } from '../components/contacts/ContactDetails';
import { ShopMap } from '../components/contacts/ShopMap';

export function ContactsPage() {
  return (
    <>
      <Title order={1} mb="lg">
        Контакти
      </Title>
      <SimpleGrid cols={{ base: 1, md: 2 }}>
        <ContactDetails />
        <ShopMap />
      </SimpleGrid>
    </>
  );
}
