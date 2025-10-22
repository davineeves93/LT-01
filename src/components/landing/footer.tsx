import Link from 'next/link';
import { BookOpen, ShieldCheck, Star, Download } from 'lucide-react';

export function Footer() {
  const seals = [
    { icon: <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />, text: "Compra 100% segura" },
    { icon: <Star className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />, text: "Garantia de 7 dias" },
    { icon: <Download className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />, text: "Download imediato" },
  ];

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {seals.map((seal, index) => (
            <div key={index} className="flex items-center justify-center gap-3">
              {seal.icon}
              <span className="font-medium text-primary/90 text-xs sm:text-sm">{seal.text}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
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
