"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
            <BookOpen className="h-7 w-7 sm:h-8 sm:w-8 text-primary transition-transform group-hover:rotate-[-5deg]" />
            <span className="text-lg sm:text-xl font-bold text-primary tracking-tight">
              Aula Mágica
            </span>
          </Link>
          <nav className="flex">
            <Button asChild size="default" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-md sm:text-base">
              <Link href="#planos">Escolher Pacote</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
