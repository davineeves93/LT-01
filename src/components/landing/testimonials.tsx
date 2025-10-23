import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Testimonials() {
  const testimonials = [
    {
      name: "Mariana Almeida",
      role: "Professora, 2º ano",
      testimonial: "O Aula Mágica transformou meu planejamento. As atividades são criativas, alinhadas à BNCC e economizam um tempo precioso. Meus alunos estão muito mais engajados!",
      avatar: "/avatars/01.png"
    },
    {
      name: "Rafael Costa",
      role: "Pai de gêmeos, 7 anos",
      testimonial: "Eu não sou pedagogo, e o material me deu a segurança que eu precisava para ajudar meus filhos em casa. É tudo muito claro, divertido e bem organizado. Eles adoram!",
      avatar: "/avatars/02.png"
    },
    {
      name: "Carla Dias",
      role: "Coordenadora Pedagógica",
      testimonial: "Recomendei o Aula Mágica para toda a minha equipe. A qualidade e a variedade do conteúdo são impressionantes. É um recurso fantástico para apoiar os professores.",
      avatar: "/avatars/03.png"
    }
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary tracking-tight">Quem usa, aprova e recomenda</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Veja o que educadores e pais estão dizendo sobre o Aula Mágica.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <Card key={index} className="flex flex-col justify-between p-6 bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-muted-foreground italic">"{item.testimonial}"</p>
              </CardContent>
              <div className="flex items-center mt-6 pt-6 border-t">
                <Avatar className="h-12 w-12">
                   <AvatarImage src={`https://i.pravatar.cc/150?img=${index+1}`} alt={item.name} />
                  <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="ml-4">
                  <p className="font-semibold text-primary">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
