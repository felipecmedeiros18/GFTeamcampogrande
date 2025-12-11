import Image from 'next/image';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/lib/placeholder-images.json';
import { MapPin } from 'lucide-react';

export default function HeroSection() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[80dvh] min-h-[600px] w-full flex items-center justify-center text-center text-white py-0">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          style={{ objectPosition: 'center 20%' }}
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
          GF Team Campo Grande RJ
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-white/90">
          Jiu-jitsu Educativo, Inclusivo e de Alto Rendimento
        </p>
        <p className="mt-4 flex items-center justify-center gap-2 font-semibold text-white/80">
          <MapPin className="h-5 w-5" />
          Est. do Cabuçu, 2047 - Sobrado - Campo Grande, Rio de Janeiro - RJ, 23052-230
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <a href="#cta">Quero Fazer Uma Aula Experimental</a>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <a href="https://wa.me/5521977316648" target="_blank">Falar no WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
