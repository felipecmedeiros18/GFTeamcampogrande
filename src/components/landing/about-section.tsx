import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import placeholderImages from '@/lib/placeholder-images.json';

export default function AboutSection() {
  const aboutImage = placeholderImages.placeholderImages.find(p => p.id === 'about-professor-students');
  
  return (
    <section className="bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-lg overflow-hidden shadow-lg">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={800}
                height={600}
                className="w-full h-auto object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-headline text-primary">Sobre Nós</h2>
            <p className="text-lg text-muted-foreground">
              A GFTeam Campo Grande RJ é uma escola de jiu-jitsu formada por uma equipe profissional dedicada ao desenvolvimento humano através do esporte.
            </p>
            <p className="text-lg text-muted-foreground">
              Trabalhamos com aulas infantis, teens e adultas, com abordagem educativa, funcional e inclusiva, além de treinos focados em alto rendimento competitivo.
            </p>
            <Card className="bg-muted/20 border-l-4 border-primary">
              <CardContent className="p-6">
                <blockquote className="text-xl font-semibold italic">
                  “O exemplo arrasta.”
                </blockquote>
                <p className="mt-2 text-muted-foreground">
                  Treinamos valores, disciplina, respeito e evolução diária.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
