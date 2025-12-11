import Link from 'next/link';
import { Button } from '@/components/ui/button';

const GiIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m10 10-2 2 2 2" />
    <path d="M14 14 16 12 14 10" />
    <path d="M5.5 16.5 9 3l4 3 4-3 3.5 13.5" />
    <path d="M8 17h8" />
  </svg>
);

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <GiIcon className="h-6 w-6 text-primary" />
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
