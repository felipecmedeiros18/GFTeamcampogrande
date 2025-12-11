import Image from 'next/image';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/lib/placeholder-images.json';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';

export default function CtaSection() {
  const ctaImage = placeholderImages.placeholderImages.find(p => p.id === 'cta-background');
  
  return (
    <section id="cta" className="relative py-20 md:py-32 text-center text-white">
      {ctaImage && (
        <Image
          src={ctaImage.imageUrl}
          alt={ctaImage.description}
          fill
          className="object-cover"
          data-ai-hint={ctaImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-headline">
          Pronto para <span className="text-primary">evoluir</span> no jiu-jitsu?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
          Agende agora sua aula experimental gratuita e venha fazer parte da nossa família.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
            <MessageCircle className="mr-2 h-5 w-5" />
            WhatsApp
          </Button>
          <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white">
            <Instagram className="mr-2 h-5 w-5" />
            Instagram
          </Button>
          <Button size="lg" variant="secondary">
            <MapPin className="mr-2 h-5 w-5" />
            Localização
          </Button>
        </div>
      </div>
    </section>
  );
}
