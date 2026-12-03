import { Anchor, Group, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IconClock, IconMail, IconMapPin, IconPhone } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { shopContacts } from './shopContacts';

export function ContactDetails() {
  return (
    <Paper withBorder radius="md" p="lg">
      <Stack gap="md">
        <Title order={2} size="h4">
          {shopContacts.name}
        </Title>
        <ContactRow icon={<IconMapPin size={18} />} label="Адреса">
          {shopContacts.address}
        </ContactRow>
        <ContactRow icon={<IconPhone size={18} />} label="Телефон">
          <Anchor href={`tel:${shopContacts.phone.replaceAll(' ', '')}`}>
            {shopContacts.phone}
          </Anchor>
        </ContactRow>
        <ContactRow icon={<IconMail size={18} />} label="Пошта">
          <Anchor href={`mailto:${shopContacts.email}`}>{shopContacts.email}</Anchor>
        </ContactRow>
        <ContactRow icon={<IconClock size={18} />} label="Години роботи">
          {shopContacts.openingHours.map((hours) => (
            <Text key={hours}>{hours}</Text>
          ))}
        </ContactRow>
      </Stack>
    </Paper>
  );
}

interface ContactRowProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}

function ContactRow({ icon, label, children }: ContactRowProps) {
  return (
    <Group align="flex-start" wrap="nowrap" gap="sm">
      <ThemeIcon variant="light" radius="xl">
        {icon}
      </ThemeIcon>
      <div>
        <Text size="sm" c="dimmed">
          {label}
        </Text>
        {children}
      </div>
    </Group>
  );
}
