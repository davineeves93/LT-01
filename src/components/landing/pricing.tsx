import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Pricing() {
  const plans = [
    {
      name: "Primeiros Passos na Matemática",
      price: "9,99",
      description: "Foco: Educação Infantil e 1º ano",
      features: [
        "Atividades para Ed. Infantil",
        "Atividades para 1º ano",
        "Acesso vitalício"
      ],
      cta: "Quero começar agora →",
      isFeatured: false
    },
    {
      name: "Matemática Completa para o Fundamental I",
      price: "29,90",
      description: "Foco: Educação Infantil ao 4º ano",
      features: [
        "Tudo do plano 'Primeiros Passos'",
        "Atividades do 2º ao 4º ano",
        "Bônus: Guia do Professor",
        "Bônus: Planilhas de Acompanhamento",
        "Bônus: Acesso ao Grupo VIP"
      ],
      cta: "Quero o Pacote Completo →",
      isFeatured: true
    }
  ];

  return (
    <section id="planos" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary tracking-tight">Escolha o pacote ideal para você</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">Comece a transformar suas aulas hoje mesmo com um investimento único.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
          {plans.map((plan) => (
            <Card key={plan.name} className={cn(
              "flex flex-col h-full shadow-lg transition-all duration-300",
              plan.isFeatured ? "border-accent border-2 relative shadow-2xl lg:scale-105" : "hover:shadow-xl"
            )}>
              {plan.isFeatured && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-xs sm:text-sm font-bold shadow-md">MAIS POPULAR</div>}
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-xl sm:text-2xl font-semibold text-primary">{plan.name}</CardTitle>
                <CardDescription className="text-sm sm:text-base pt-1">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="text-center my-4 sm:my-6">
                  <span className="text-sm text-muted-foreground">R$</span>
                  <span className="text-4xl sm:text-5xl font-bold text-primary">{plan.price.split(',')[0]}</span>
                  <span className="text-lg sm:text-xl font-bold text-primary">,{plan.price.split(',')[1]}</span>
                  <p className="text-muted-foreground text-xs sm:text-sm mt-1">pagamento único</p>
                </div>
                <ul className="space-y-3 text-sm sm:text-base">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-primary/90">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-4 sm:p-6">
                <Button asChild size="lg" className={cn(
                  "w-full font-bold text-base",
                  plan.isFeatured ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg" : "bg-primary hover:bg-primary/90 text-primary-foreground"
                )}>
                  <Link href="#">{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
