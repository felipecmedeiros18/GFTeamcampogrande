import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";

export default function ScheduleSection() {
  const scheduleImages = placeholderImages.placeholderImages.filter(p => p.id.startsWith('schedule-full-'));

  return (
    <section className="bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">Horários das Turmas</h2>
          <p className="text-lg text-muted-foreground mt-2">Confira nossa grade de horários completa</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {scheduleImages.map((item) => (
            <div key={item.id} className="overflow-hidden bg-background shadow-lg transition-transform duration-300 hover:scale-105 rounded-lg">
              {item.imageUrl && (
                <div className="relative w-full pb-[141%]">
                  <Image
                    src={item.imageUrl}
                    alt={item.description}
                    fill
                    className="object-contain"
                    data-ai-hint={item.imageHint}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
