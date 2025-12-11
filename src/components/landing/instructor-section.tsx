import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent } from '../ui/card';

export default function InstructorSection() {
  const instructorImage = placeholderImages.placeholderImages.find(p => p.id === 'instructor-profile');

  return (
    <section className="bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-3xl font-bold font-headline text-primary">O Professor</h2>
            <p className="text-lg text-muted-foreground">
              Professor faixa-preta formado pela GFTeam, com anos de experiência no ensino de jiu-jitsu para todas as idades.
            </p>
            <p className="text-lg text-muted-foreground">
              Atua com metodologia baseada em disciplina, técnica, respeito e evolução constante, sempre prezando por um ambiente inclusivo e motivador.
            </p>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
             <div className="rounded-full overflow-hidden border-4 border-primary shadow-lg w-64 h-64 md:w-80 md:h-80">
              {instructorImage && (
                <Image
                  src={instructorImage.imageUrl}
                  alt={instructorImage.description}
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  data-ai-hint={instructorImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
