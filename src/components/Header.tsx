'use client';

import { Container, Group, Text, ActionIcon, Box } from '@mantine/core';
import { IconSearch, IconUser } from '@tabler/icons-react';
import Link from 'next/link';
import styles from './Header.module.css';

const navLinks = [
    { label: 'Models', href: '/models' },
    { label: 'Electric', href: '/models?type=electric' },
    { label: 'Purchase', href: '/contact' },
    { label: 'Services', href: '/services' },
    { label: 'Heritage', href: '/heritage' },
    { label: 'My Porsche', href: '/account' },
];

export function Header() {
    return (
        <Box component="header" className={styles.header}>
            <Container size="xl" className={styles.inner}>
                <Link href="/" className={styles.logo}>
                    <Text fw={700} size="xl" c="white">
                        PORSCHE
                    </Text>
                </Link>

                <Group gap="xl" className={styles.nav}>
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="nav-link">
                            {link.label}
                        </Link>
                    ))}
                </Group>

                <Group gap="md">
                    <ActionIcon variant="subtle" color="white" size="lg">
                        <IconSearch size={20} />
                    </ActionIcon>
                    <ActionIcon variant="subtle" color="white" size="lg">
                        <IconUser size={20} />
                    </ActionIcon>
                </Group>
            </Container>
        </Box>
    );
}
