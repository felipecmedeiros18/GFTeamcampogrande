import Image from 'next/image';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/lib/placeholder-images.json';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import Link from 'next/link';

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
          Pronto para evoluir no jiu-jitsu?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/80">
          Agende agora sua aula experimental gratuita e venha fazer parte da nossa família.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white" asChild>
            <Link href="https://wa.me/5521977316648" target="_blank">
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp
            </Link>
          </Button>
          <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white" asChild>
            <Link href="https://www.instagram.com/gfteamcg.rj?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank">
              <span>
                <Instagram className="mr-2 h-5 w-5" />
                Instagram
              </span>
            </Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="https://share.google/OkkxV06DqatJpQYJy" target="_blank">
              <MapPin className="mr-2 h-5 w-5" />
              Localização
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
