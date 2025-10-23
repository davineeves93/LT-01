import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export function Footer() {

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary">Aula Mágica</span>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground order-last sm:order-none text-center">
            &copy; {new Date().getFullYear()} Aula Mágica. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 text-xs sm:text-sm">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacidade
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Suporte
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
