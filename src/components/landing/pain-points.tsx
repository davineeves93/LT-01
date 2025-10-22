import { XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function PainPoints() {
  const frustrations = [
    "Criar atividades do zero, noite adentro",
    "Ver alunos desinteressados e com dificuldade",
    "Sentir-se sempre em atraso com o planejamento",
    "Falta de materiais bonitos e que engajam",
    "Dificuldade em alinhar tudo com a BNCC",
    "Pressão por inovação sem apoio ou tempo",
  ];

  return (
    <section id="pain" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight max-w-3xl mx-auto">
          Você está lutando pra dar conta de tudo... mas parece que nunca é o bastante?
        </h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {frustrations.map((frustration) => (
            <Card key={frustration} className="bg-secondary/30 border-none transition-transform hover:-translate-y-1">
              <CardContent className="p-6 flex items-start gap-4">
                <XCircle className="h-7 w-7 text-red-500/80 mt-0.5 flex-shrink-0" />
                <p className="text-primary/90 font-medium">{frustration}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-16 text-xl italic text-muted-foreground max-w-3xl mx-auto">
          A culpa não é sua. Você só não tinha as ferramentas certas pra te apoiar de verdade — até agora.
        </p>
      </div>
    </section>
  );
}
