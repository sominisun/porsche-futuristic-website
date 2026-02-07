'use client';

import { Badge, Box, Group, Text, Title } from '@mantine/core';
import { IconBolt, IconEye } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './ModelCard.module.css';
import type { PorscheModel } from '@/data/models';

interface ModelCardProps {
    model: PorscheModel;
}

export function ModelCard({ model }: ModelCardProps) {
    return (
        <Link href={`/models/${model.id}`} className={styles.cardLink}>
            <article className={styles.card}>
                {/* Holographic border effect */}
                <div className={styles.holoBorder} />

                {/* Image container with 3D effect */}
                <div className={styles.imageWrapper}>
                    <Image
                        src={model.image}
                        alt={model.name}
                        fill
                        className={styles.image}
                    />
                    <div className={styles.imageOverlay} />

                    {/* Quick view button */}
                    <button className={styles.quickView}>
                        <IconEye size={18} />
                        <span>Quick View</span>
                    </button>
                </div>

                {/* Content */}
                <Box className={styles.content}>
                    {/* Badges */}
                    <Group gap="xs" mb="sm">
                        {model.isElectric && (
                            <Badge className={styles.evBadge} leftSection={<IconBolt size={12} />}>
                                Electric
                            </Badge>
                        )}
                        <Badge className={styles.yearBadge}>2031</Badge>
                    </Group>

                    {/* Model info */}
                    <Title order={3} className={styles.modelName}>
                        {model.name}
                    </Title>

                    <Text className={styles.tagline}>
                        {model.tagline}
                    </Text>

                    {/* Specs preview */}
                    <Group gap="lg" className={styles.specs}>
                        <div className={styles.specItem}>
                            <Text className={styles.specValue}>{model.specs.power}</Text>
                            <Text className={styles.specLabel}>Power</Text>
                        </div>
                        <div className={styles.specItem}>
                            <Text className={styles.specValue}>{model.specs.acceleration}</Text>
                            <Text className={styles.specLabel}>0-100 km/h</Text>
                        </div>
                    </Group>

                    {/* Price */}
                    <Group justify="space-between" align="center" mt="lg">
                        <div>
                            <Text className={styles.priceLabel}>Starting from</Text>
                            <Text className={styles.price}>
                                ${model.startingPrice.toLocaleString()}
                            </Text>
                        </div>
                        <div className={styles.configureBtn}>
                            Configure
                            <span className={styles.arrow}>→</span>
                        </div>
                    </Group>
                </Box>

                {/* Neural pulse effect on hover */}
                <div className={styles.neuralPulse} />
            </article>
        </Link>
    );
}
