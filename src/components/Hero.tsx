'use client';

import { Button, Container, Group, Text, Title, Box } from '@mantine/core';
import { IconArrowRight, IconEye } from '@tabler/icons-react';
import Image from 'next/image';
import styles from './Hero.module.css';

interface HeroProps {
    title?: string;
    subtitle?: string;
    backgroundImage?: string;
    ctaText?: string;
    ctaLink?: string;
}

// Pre-defined particle positions to avoid hydration mismatch
const PARTICLE_POSITIONS = [
    { left: '10%', top: '15%', delay: '0s' },
    { left: '25%', top: '35%', delay: '0.5s' },
    { left: '45%', top: '20%', delay: '1s' },
    { left: '60%', top: '45%', delay: '1.5s' },
    { left: '75%', top: '25%', delay: '2s' },
    { left: '85%', top: '55%', delay: '2.5s' },
    { left: '15%', top: '65%', delay: '3s' },
    { left: '35%', top: '75%', delay: '3.5s' },
    { left: '55%', top: '85%', delay: '4s' },
    { left: '70%', top: '70%', delay: '4.5s' },
    { left: '90%', top: '15%', delay: '1.2s' },
    { left: '5%', top: '45%', delay: '2.2s' },
    { left: '30%', top: '10%', delay: '0.8s' },
    { left: '50%', top: '60%', delay: '3.2s' },
    { left: '80%', top: '40%', delay: '1.8s' },
    { left: '20%', top: '80%', delay: '2.8s' },
    { left: '65%', top: '5%', delay: '0.3s' },
    { left: '40%', top: '50%', delay: '4.2s' },
    { left: '95%', top: '75%', delay: '3.8s' },
    { left: '8%', top: '90%', delay: '4.8s' },
];

export function Hero({
    title = 'The Future is Electric',
    subtitle = 'Experience the next generation of Porsche performance. Where precision engineering meets sustainable innovation.',
    backgroundImage = '/images/hero.jpg',
    ctaText = 'Explore Models',
    ctaLink = '/models',
}: HeroProps) {
    return (
        <section className={styles.hero}>
            {/* Background with parallax effect */}
            <div className={styles.backgroundWrapper}>
                <Image
                    src={backgroundImage}
                    alt="Porsche Hero"
                    fill
                    priority
                    quality={100}
                    className={styles.backgroundImage}
                />
                <div className={styles.overlay} />

                {/* Particle effect layer with deterministic positions */}
                <div className={styles.particleLayer}>
                    {PARTICLE_POSITIONS.map((pos, i) => (
                        <span
                            key={i}
                            className={styles.particle}
                            style={{
                                left: pos.left,
                                top: pos.top,
                                animationDelay: pos.delay,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Content */}
            <Container size="xl" className={styles.content}>
                <Box className={styles.textWrapper}>
                    {/* Year indicator */}
                    <Text className={styles.yearBadge}>
                        <span className={styles.aiIndicator} />
                        PORSCHE 2031
                    </Text>

                    {/* Main title with holographic effect */}
                    <Title order={1} className={styles.title}>
                        <span className={styles.holoText}>{title}</span>
                    </Title>

                    {/* Subtitle */}
                    <Text className={styles.subtitle}>
                        {subtitle}
                    </Text>

                    {/* CTA Buttons */}
                    <Group gap="lg" className={styles.ctaGroup}>
                        <Button
                            component="a"
                            href={ctaLink}
                            size="lg"
                            className={styles.primaryBtn}
                            rightSection={<IconArrowRight size={20} />}
                        >
                            {ctaText}
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className={styles.secondaryBtn}
                            leftSection={<IconEye size={20} />}
                        >
                            Enter AR Showroom
                        </Button>
                    </Group>
                </Box>

                {/* Scroll indicator */}
                <div className={styles.scrollIndicator}>
                    <span className={styles.scrollLine} />
                    <Text size="xs" c="dimmed" tt="uppercase" style={{ letterSpacing: '0.1em' }}>
                        Scroll to explore
                    </Text>
                </div>
            </Container>
        </section>
    );
}
