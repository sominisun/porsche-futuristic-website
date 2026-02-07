import { Container, Title, Text, SimpleGrid, Box, Button, Group, Badge } from '@mantine/core';
import { Header, Hero, ModelCard, Footer, ImmersiveShowroom, AIAdvisor } from '@/components';
import { porscheModels } from '@/data/models';
import { IconArrowRight, IconSparkles, IconBolt } from '@tabler/icons-react';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      <Header />

      {/* Hero Section - Futuristic 2031 */}
      <Hero
        title="The Future is Electric"
        subtitle="Experience the next generation of Porsche performance. Where precision engineering meets sustainable innovation."
        backgroundImage="/images/hero-main.jpg"
      />

      {/* Featured Models Section */}
      <Box className="section" style={{ background: 'var(--neural-gray)' }}>
        <Container size="xl">
          <Box mb={60} ta="center">
            <Badge
              className={styles.sectionBadge}
              leftSection={<IconBolt size={12} />}
            >
              2031 Collection
            </Badge>
            <Title className={styles.sectionTitle}>Explore Our Models</Title>
            <Text className={styles.sectionSubtitle}>
              From iconic sports cars to revolutionary electric vehicles, find your perfect Porsche.
            </Text>
          </Box>

          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="xl">
            {porscheModels.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
          </SimpleGrid>

          <Group justify="center" mt={60}>
            <Button
              size="lg"
              className={styles.viewAllBtn}
              rightSection={<IconArrowRight size={18} />}
            >
              View All Models
            </Button>
          </Group>
        </Container>
      </Box>

      {/* Immersive Showroom Section */}
      <ImmersiveShowroom />

      {/* AI Advisor Section */}
      <AIAdvisor />

      {/* Brand Story Section - Updated for 2031 */}
      <Box className="section" style={{ background: 'var(--neural-gray)' }}>
        <Container size="xl">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing={60}>
            <Box>
              <Badge className={styles.legacyBadge}>
                <IconSparkles size={12} />
                Since 1948
              </Badge>
              <Title order={2} className={styles.storyTitle}>
                A Legacy of Excellence
              </Title>
              <Text className={styles.storyText} mb="xl">
                From the legendary 356 to the revolutionary Taycan, we've spent over 80 years
                pushing the boundaries of what's possible in automotive engineering.
              </Text>
              <Text className={styles.storyText}>
                In 2031, we continue our mission: creating vehicles that don't just move you
                from place to place, but move something within you.
              </Text>
              <Button mt="xl" size="lg" className={styles.heritageBtn}>
                Explore Our Heritage
              </Button>
            </Box>
            <Box className={styles.storyImage}>
              <img
                src="/images/classic-356.jpg"
                alt="Classic Porsche 356"
                className={styles.classicImage}
              />
              <div className={styles.imageOverlay} />
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* CTA Section - Futuristic */}
      <Box className={styles.ctaSection}>
        <div className={styles.ctaParticles} />
        <Container size="md" style={{ position: 'relative', zIndex: 10 }}>
          <Box ta="center">
            <Title order={2} className={styles.ctaTitle}>
              Ready to Experience the Future?
            </Title>
            <Text className={styles.ctaText}>
              Book a test drive today and discover why there is no substitute.
            </Text>
            <Group justify="center" gap="md">
              <Button size="lg" className={styles.ctaPrimaryBtn}>
                Book Test Drive
              </Button>
              <Button size="lg" className={styles.ctaSecondaryBtn}>
                Enter AR Showroom
              </Button>
            </Group>
          </Box>
        </Container>
      </Box>

      <Footer />
    </>
  );
}
