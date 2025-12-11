import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import placeholderImages from "@/lib/placeholder-images.json";

const scheduleData = [
  {
    title: "Baby / Heroes Kids",
    times: ["Seg, Qua, Sex - 18:00", "Ter, Qui - 09:00"],
    image: placeholderImages.placeholderImages.find(p => p.id === 'schedule-kids'),
  },
  {
    title: "Teen Heroes",
    times: ["Seg, Qua, Sex - 19:00", "Ter, Qui - 10:00"],
    image: placeholderImages.placeholderImages.find(p => p.id === 'schedule-teens'),
  },
  {
    title: "Adultos",
    times: ["Seg a Sex - 07:00, 12:00, 20:00", "Sáb - 10:00"],
    image: placeholderImages.placeholderImages.find(p => p.id === 'schedule-adults'),
  },
];

export default function ScheduleSection() {
  return (
    <section className="bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline text-primary">Horários das Turmas</h2>
          <p className="text-lg text-muted-foreground mt-2">Encontre o melhor horário para você</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {scheduleData.map((item) => (
            <Card key={item.title} className="overflow-hidden bg-background shadow-lg transition-transform duration-300 hover:scale-105">
              {item.image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={item.image.imageUrl}
                    alt={item.image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={item.image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl text-primary">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {item.times.map((time) => (
                    <li key={time} className="text-muted-foreground font-medium">{time}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
