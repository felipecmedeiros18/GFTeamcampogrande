import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookOpen, BrainCircuit, Trophy, ShieldCheck, TrendingUp } from 'lucide-react';

const differentiators = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Equipe de Alto Nível',
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Treinamento Educativo e Inclusivo',
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Desenvolvimento físico + emocional para crianças',
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: 'Preparação Competitiva',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Ambiente seguro e acolhedor',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Resultados reais — evolução contínua',
  },
];

export default function DifferentiatorsSection() {
  return (
    <section className="bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline text-primary">Nossos Diferenciais</h2>
          <p className="text-lg text-muted-foreground mt-2">O que nos torna únicos</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item, index) => (
            <Card key={index} className="bg-background text-center p-6 border-transparent hover:border-primary shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20">
              <CardHeader className="flex flex-col items-center justify-center space-y-4">
                {item.icon}
                <CardTitle className="text-xl font-semibold">{item.title}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
