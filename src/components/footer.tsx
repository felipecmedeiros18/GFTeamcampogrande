import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-muted/40">
      <div className="container py-8 flex flex-col sm:flex-row justify-between items-center">
        <div className="mb-4 sm:mb-0">
          <p className="text-sm text-muted-foreground">
            &copy; {year} GF Team Campo Grande RJ. Todos os direitos reservados.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://wa.me/5521977316648" target="_blank">
              <MessageCircle className="h-5 w-5 text-muted-foreground" />
              <span className="sr-only">WhatsApp</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://www.instagram.com/gfteamcg.rj?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank">
              <Instagram className="h-5 w-5 text-muted-foreground" />
              <span className="sr-only">Instagram</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://share.google/OkkxV06DqatJpQYJy" target="_blank">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <span className="sr-only">Localização</span>
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
