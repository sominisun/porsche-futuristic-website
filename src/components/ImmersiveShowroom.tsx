'use client';

import { Box, Container, Title, Text, Group, Badge, Button } from '@mantine/core';
import { IconCube, IconAugmentedReality, Icon360View, IconVolume } from '@tabler/icons-react';
import styles from './ImmersiveShowroom.module.css';

interface ImmersiveShowroomProps {
    modelName?: string;
    modelImage?: string;
}

export function ImmersiveShowroom({
    modelName = 'Taycan Turbo S',
    modelImage = '/images/taycan.jpg',
}: ImmersiveShowroomProps) {
    return (
        <section className={styles.section}>
            <Container size="xl">
                {/* Header */}
                <Box className={styles.header}>
                    <Badge className={styles.badge}>
                        <IconAugmentedReality size={14} />
                        Immersive Experience
                    </Badge>
                    <Title order={2} className={styles.title}>
                        Step Inside The Future
                    </Title>
                    <Text className={styles.subtitle}>
                        Experience every detail in breathtaking 360° with our holographic showroom technology
                    </Text>
                </Box>

                {/* Showroom Display */}
                <div className={styles.showroomContainer}>
                    {/* Main 3D View */}
                    <div className={styles.mainView}>
                        <div className={styles.viewFrame}>
                            <div className={styles.scanLines} />
                            <div className={styles.holoOverlay} />

                            {/* Placeholder for 3D model */}
                            <div className={styles.modelPlaceholder}>
                                <IconCube size={80} stroke={1} className={styles.cubeIcon} />
                                <Text className={styles.loadingText}>Loading 3D Model...</Text>
                            </div>

                            {/* View controls */}
                            <div className={styles.viewControls}>
                                <button className={styles.controlBtn}>
                                    <Icon360View size={20} />
                                    <span>360°</span>
                                </button>
                                <button className={styles.controlBtn}>
                                    <IconVolume size={20} />
                                    <span>Sound</span>
                                </button>
                            </div>

                            {/* Corner markers */}
                            <div className={styles.cornerTL} />
                            <div className={styles.cornerTR} />
                            <div className={styles.cornerBL} />
                            <div className={styles.cornerBR} />
                        </div>
                    </div>

                    {/* Experience Options */}
                    <div className={styles.options}>
                        <div className={styles.optionCard}>
                            <div className={styles.optionIcon}>
                                <IconAugmentedReality size={32} />
                            </div>
                            <Text className={styles.optionTitle}>AR View</Text>
                            <Text className={styles.optionDesc}>
                                See the car in your driveway using augmented reality
                            </Text>
                            <Button className={styles.optionBtn} variant="outline" size="sm">
                                Launch AR
                            </Button>
                        </div>

                        <div className={styles.optionCard}>
                            <div className={styles.optionIcon}>
                                <Icon360View size={32} />
                            </div>
                            <Text className={styles.optionTitle}>Interior Tour</Text>
                            <Text className={styles.optionDesc}>
                                Explore every detail of the cockpit in stunning detail
                            </Text>
                            <Button className={styles.optionBtn} variant="outline" size="sm">
                                Enter
                            </Button>
                        </div>

                        <div className={`${styles.optionCard} ${styles.vrCard}`}>
                            <div className={styles.vrBadge}>Coming 2032</div>
                            <div className={styles.optionIcon}>
                                <IconCube size={32} />
                            </div>
                            <Text className={styles.optionTitle}>VR Test Drive</Text>
                            <Text className={styles.optionDesc}>
                                Experience the thrill of driving on legendary tracks
                            </Text>
                            <Button className={styles.optionBtn} variant="outline" size="sm" disabled>
                                Notify Me
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Bottom Stats */}
                <Group justify="center" gap={60} className={styles.stats}>
                    <div className={styles.stat}>
                        <Text className={styles.statValue}>4K</Text>
                        <Text className={styles.statLabel}>Resolution</Text>
                    </div>
                    <div className={styles.stat}>
                        <Text className={styles.statValue}>360°</Text>
                        <Text className={styles.statLabel}>View</Text>
                    </div>
                    <div className={styles.stat}>
                        <Text className={styles.statValue}>120fps</Text>
                        <Text className={styles.statLabel}>Smooth</Text>
                    </div>
                    <div className={styles.stat}>
                        <Text className={styles.statValue}>AI</Text>
                        <Text className={styles.statLabel}>Enhanced</Text>
                    </div>
                </Group>
            </Container>
        </section>
    );
}
