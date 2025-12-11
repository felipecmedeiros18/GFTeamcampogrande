import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

export default function GallerySection() {
  const galleryImages = placeholderImages.placeholderImages.filter(p => p.id.startsWith('gallery-'));

  return (
    <section>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline text-primary">Galeria de Momentos</h2>
          <p className="text-lg text-muted-foreground mt-2">Nossa jornada em imagens</p>
        </div>
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map(image => (
            <div key={image.id} className="overflow-hidden rounded-lg shadow-lg break-inside-avoid">
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={600}
                height={400}
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-300"
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
