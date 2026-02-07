'use client';

import { Container, Group, Text, Stack, Anchor, Box, Divider } from '@mantine/core';
import { IconBrandFacebook, IconBrandInstagram, IconBrandYoutube, IconBrandTwitter } from '@tabler/icons-react';
import Link from 'next/link';
import styles from './Footer.module.css';

const footerLinks = [
    {
        title: 'Models',
        links: ['911', 'Taycan', 'Cayenne', 'Panamera', 'Macan'],
    },
    {
        title: 'Services',
        links: ['Financing', 'Insurance', 'Maintenance', 'Accessories', 'Porsche Approved'],
    },
    {
        title: 'Company',
        links: ['About Us', 'Careers', 'Press', 'Sustainability', 'Contact'],
    },
];

export function Footer() {
    return (
        <Box component="footer" className={styles.footer}>
            <Container size="xl">
                <Group justify="space-between" align="flex-start" wrap="wrap" gap="xl">
                    {/* Brand Section */}
                    <Stack gap="md" className={styles.brand}>
                        <Text fw={700} size="xl" c="white" style={{ letterSpacing: '0.2em' }}>
                            PORSCHE
                        </Text>
                        <Text size="sm" c="dimmed" maw={300}>
                            There is no substitute. Experience the thrill of driving a Porsche.
                        </Text>
                        <Group gap="md">
                            <Anchor href="#" c="dimmed"><IconBrandFacebook size={20} /></Anchor>
                            <Anchor href="#" c="dimmed"><IconBrandInstagram size={20} /></Anchor>
                            <Anchor href="#" c="dimmed"><IconBrandYoutube size={20} /></Anchor>
                            <Anchor href="#" c="dimmed"><IconBrandTwitter size={20} /></Anchor>
                        </Group>
                    </Stack>

                    {/* Links Sections */}
                    {footerLinks.map((section) => (
                        <Stack key={section.title} gap="sm">
                            <Text fw={600} c="white" size="sm" tt="uppercase">
                                {section.title}
                            </Text>
                            {section.links.map((link) => (
                                <Anchor key={link} component={Link} href="#" c="dimmed" size="sm">
                                    {link}
                                </Anchor>
                            ))}
                        </Stack>
                    ))}
                </Group>

                <Divider my="xl" color="dark.5" />

                <Group justify="space-between" wrap="wrap" gap="md">
                    <Text size="xs" c="dimmed">
                        © 2026 Porsche. All rights reserved.
                    </Text>
                    <Group gap="md">
                        <Anchor href="#" c="dimmed" size="xs">Privacy Policy</Anchor>
                        <Anchor href="#" c="dimmed" size="xs">Terms of Service</Anchor>
                        <Anchor href="#" c="dimmed" size="xs">Cookie Settings</Anchor>
                    </Group>
                </Group>
            </Container>
        </Box>
    );
}
