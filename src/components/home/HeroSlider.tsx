import { Carousel } from '@mantine/carousel';
import { BackgroundImage, Button, Overlay, Stack, Text, Title } from '@mantine/core';
import Autoplay from 'embla-carousel-autoplay';
import { useState } from 'react';
import { Link } from 'react-router';
import { heroSlides, type HeroSlide } from './heroSlides';

const AUTOPLAY_DELAY_MS = 5000;

export function HeroSlider() {
  const [autoplay] = useState(() =>
    Autoplay({ delay: AUTOPLAY_DELAY_MS, stopOnMouseEnter: true, stopOnInteraction: false }),
  );

  return (
    <Carousel
      withIndicators
      emblaOptions={{ loop: true }}
      plugins={[autoplay]}
      mb="xl"
      aria-label="Акції та добірки"
    >
      {heroSlides.map((slide) => (
        <Carousel.Slide key={slide.id}>
          <HeroSlideContent slide={slide} />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}

interface HeroSlideContentProps {
  slide: HeroSlide;
}

function HeroSlideContent({ slide }: HeroSlideContentProps) {
  return (
    <BackgroundImage src={slide.imageUrl} h={{ base: 280, sm: 400 }} radius="md" pos="relative">
      <Overlay
        gradient="linear-gradient(90deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 85%)"
        opacity={1}
        radius="md"
        zIndex={0}
      />
      <Stack
        pos="relative"
        h="100%"
        justify="center"
        align="flex-start"
        gap="sm"
        maw={520}
        px={{ base: 48, sm: 64 }}
      >
        <Title order={2} c="white" fz={{ base: 'h3', sm: 'h2' }}>
          {slide.title}
        </Title>
        <Text c="white" fz={{ base: 'sm', sm: 'lg' }}>
          {slide.subtitle}
        </Text>
        <Button component={Link} to={slide.link} mt="xs">
          {slide.linkLabel}
        </Button>
      </Stack>
    </BackgroundImage>
  );
}
