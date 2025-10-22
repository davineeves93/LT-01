import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  const benefits = [
    "Acesso imediato após a compra",
    "PDFs prontos para imprimir",
    "100% alinhado à BNCC",
  ];

  return (
    <section className="relative pt-24 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-white to-white"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tighter">
              Recupere seu tempo, sua energia e o prazer de ensinar.
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Um material completo e pronto para uso, criado para transformar o aprendizado de matemática em algo leve, divertido e encantador — na escola ou em casa.
            </p>
            <ul className="space-y-3 inline-block text-left mx-auto lg:mx-0">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 flex-shrink-0" />
                  <span className="font-medium text-primary/90 text-sm sm:text-base">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-center lg:justify-start pt-2">
              <Button asChild size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base sm:text-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                <Link href="#planos">Quero transformar minhas aulas agora →</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center items-center lg:order-first">
            <Image
              src="https://i.ibb.co/nNZgt3pf/Chat-GPT-Image-22-de-out-de-2025-12-52-27.png"
              alt="Crianças aprendendo matemática de forma divertida com ilustrações coloridas."
              width={600}
              height={500}
              className="rounded-2xl shadow-2xl object-cover"
              priority
              data-ai-hint="math activities kids"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
