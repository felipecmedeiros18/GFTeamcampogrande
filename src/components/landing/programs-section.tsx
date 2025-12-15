import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const programs = [
  {
    title: "Infantil (3 a 6 anos)",
    description: "Foco no desenvolvimento motor, disciplina, coordenação e, acima de tudo, diversão, introduzindo os pequenos ao mundo do jiu-jitsu de forma lúdica."
  },
  {
    title: "Kids (7 a 10 anos)",
    description: "Construção de uma base técnica sólida, combinada com o fortalecimento de habilidades emocionais e sociais, como respeito, confiança e trabalho em equipe."
  },
  {
    title: "Teens (11 a 14 anos)",
    description: "Aprimoramento técnico avançado e introdução ao treinamento físico específico para a idade, preparando os jovens para desafios maiores dentro e fora do tatame."
  },
  {
    title: "Adultos – Iniciante e Avançado",
    description: "Treinamento completo que abrange desde os fundamentos para iniciantes até as técnicas e táticas mais avançadas para graduados, com foco em condicionamento físico e defesa pessoal."
  },
  {
    title: "Competição / Alto Rendimento",
    description: "Turma de elite focada em preparação física intensa, drills específicos, ritmo de luta e estratégias de competição para atletas que buscam o pódio."
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">Nossas Turmas</h2>
          <p className="text-lg text-muted-foreground mt-2">Programas para todas as idades e níveis</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {programs.map((program, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-xl font-semibold hover:text-primary">
                  {program.title}
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground">
                  {program.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
