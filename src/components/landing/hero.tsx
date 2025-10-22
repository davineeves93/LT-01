import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-product-image');

  const benefits = [
    "Acesso imediato após a compra",
    "PDFs prontos para imprimir",
    "100% alinhado à BNCC",
  ];

  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-white to-white"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-primary tracking-tighter">
              Você está exausta de planejar aulas e ainda ouvir que precisa ser mais criativa?
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Recupere seu tempo e o prazer de ensinar com o Dominando a Matemática — um pacote com mais de 700 atividades prontas, lindas e 100% alinhadas à BNCC.
            </p>
            <ul className="space-y-3 inline-block text-left mx-auto lg:mx-0">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="font-medium text-primary/90">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-center lg:justify-start">
              <Button asChild size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                <Link href="#planos">Quero transformar minhas aulas agora →</Link>
              </Button>
            </div>
          </div>
          <div className="relative w-full aspect-square lg:aspect-[6/5] rounded-2xl overflow-hidden shadow-2xl group">
             <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
