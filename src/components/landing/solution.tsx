import { Award, BookCopy, Users, Library } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export function Solution() {
  const solutions = [
    {
      icon: <Library className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />,
      title: "Mais de 700 atividades prontas e ilustradas",
      description: "Economize dezenas de horas com nosso acervo completo e visualmente atraente."
    },
    {
      icon: <BookCopy className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />,
      title: "Organizado por ano e conteúdo",
      description: "Encontre exatamente o que precisa em segundos, sem estresse."
    },
    {
      icon: <Users className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />,
      title: "Ideal para sala de aula, reforço ou uso em casa",
      description: "Um material flexível que se adapta à sua necessidade e à dos seus alunos."
    },
    {
      icon: <Award className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />,
      title: "Alinhado à BNCC com progressão pedagógica",
      description: "Tenha a segurança de estar usando um material que segue as diretrizes nacionais."
    }
  ];

  return (
    <section id="solution" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary tracking-tight">
          Atividades prontas que organizam seu tempo e reacendem sua criatividade.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
          Tudo o que você precisa para tornar suas aulas de matemática inesquecíveis está aqui, em um só lugar.
        </p>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {solutions.map((solution, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="items-center pb-4">
                <div className="bg-primary/10 p-3 sm:p-4 rounded-full">
                  {solution.icon}
                </div>
                <CardTitle className="mt-4 !text-base sm:!text-lg text-primary">{solution.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
                <CardDescription className="text-sm sm:text-base">
                  {solution.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
