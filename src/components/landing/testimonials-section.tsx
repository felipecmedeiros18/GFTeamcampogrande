import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Meu filho ganhou uma confiança e disciplina que ele vai levar pra vida toda. O ambiente é incrível e os treinadores são muito profissionais.",
    author: "Mãe de Aluno",
  },
  {
    quote: "Ambiente incrível, treinadores profissionais de verdade. A evolução que eu tive no meu jiu-jitsu em poucos meses foi visível.",
    author: "Aluno Adulto",
  },
  {
    quote: "A melhor decisão que tomei foi matricular minha filha. Ela ama as aulas, fez novas amizades e está muito mais focada na escola!",
    author: "Pai de Aluna",
  },
  {
    quote: "Evolução visível mês após mês! Os treinos são puxados mas a recompensa é enorme. Recomendo para todos.",
    author: "Atleta de Competição",
  },
];

export default function TestimonialsSection() {
  return (
    <section>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline text-primary">O que Nossos Alunos Dizem</h2>
          <p className="text-lg text-muted-foreground mt-2">A voz da nossa comunidade</p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full bg-background flex flex-col justify-between shadow-md">
                    <CardContent className="p-6 text-center flex-grow">
                      <Quote className="h-8 w-8 text-primary mx-auto mb-4" />
                      <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
                    </CardContent>
                    <div className="p-4 bg-muted/20 text-center">
                        <p className="font-semibold text-foreground">{testimonial.author}</p>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
