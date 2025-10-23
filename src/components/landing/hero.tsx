import Image from 'next/image';
import { Check, ShieldCheck, Download, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  const benefits = [
    "+700 atividades prontas (1º ao 4º ano)",
    "7 bônus exclusivos incluídos",
    "Material pronto para imprimir e aplicar",
    "100% alinhado à BNCC",
  ];

  const guarantees = [
    { icon: <Check className="h-6 w-6 text-primary" />, text: "Alinhado à BNCC" },
    { icon: <ShieldCheck className="h-6 w-6 text-primary" />, text: "Compra 100% segura" },
    { icon: <Download className="h-6 w-6 text-primary" />, text: "Download imediato" },
    { icon: <Award className="h-6 w-6 text-primary" />, text: "Garantia de 7 dias" },
  ];

  return (
    <section className="relative pt-24 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-white"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Coluna de Texto */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tighter">
              Chega de passar horas montando folhas de Matemática.
              Tenha um ano inteiro de aulas prontas — lindas, lúdicas e alinhadas à BNCC.
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Mais de 700 atividades organizadas por ano + 7 bônus pedagógicos para facilitar seu planejamento e transformar suas aulas em experiências divertidas e eficazes.
            </p>
            <ul className="space-y-3 inline-block text-left mx-auto lg:mx-0">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <Check className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500 flex-shrink-0" />
                  <span className="font-medium text-primary/90 text-sm sm:text-base">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-center lg:justify-start pt-2">
              <Button asChild size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base sm:text-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                <Link href="#planos">Quero garantir meu material completo →</Link>
              </Button>
            </div>
          </div>

          {/* Coluna da Imagem e Garantias */}
          <div className="flex flex-col items-center gap-8">
            <Image
              src="https://i.ibb.co/nNZgt3pf/Chat-GPT-Image-22-de-out-de-2025-12-52-27.png"
              alt="Material didático 'Atividades de Matemática' em livro e tablet."
              width={600}
              height={500}
              className="rounded-2xl shadow-2xl object-cover"
              priority
              data-ai-hint="math activities product mockup"
            />
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              {guarantees.map((item) => (
                <div key={item.text} className="flex items-center justify-center gap-3 p-4 border rounded-lg bg-white/50">
                  {item.icon}
                  <span className="font-medium text-primary/90 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
