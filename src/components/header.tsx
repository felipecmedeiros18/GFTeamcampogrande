import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image
              src="https://i.imgur.com/mLZrdBU.jpeg"
              alt="GF Team Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="font-bold">
              GF Team <span className="hidden sm:inline-block">Campo Grande RJ</span>
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild>
            <a href="#cta">Fazer Aula Experimental</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
