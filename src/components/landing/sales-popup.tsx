"use client";

import { useState, useEffect } from 'react';
import { ShoppingCart, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const fakePurchases = [
  { name: 'Fernanda M.', location: 'São Paulo, SP' },
  { name: 'Juliana P.', location: 'Rio de Janeiro, RJ' },
  { name: 'Carlos A.', location: 'Belo Horizonte, MG' },
  { name: 'Ana L.', location: 'Salvador, BA' },
  { name: 'Beatriz C.', location: 'Fortaleza, CE' },
  { name: 'Marcos S.', location: 'Curitiba, PR' },
  { name: 'Renata O.', location: 'Recife, PE' },
];

const SalesPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [purchase, setPurchase] = useState(fakePurchases[0]);

  useEffect(() => {
    const showRandomPopup = () => {
      const randomPurchase = fakePurchases[Math.floor(Math.random() * fakePurchases.length)];
      const randomTime = Math.floor(Math.random() * 5) + 1;
      setPurchase({ ...randomPurchase, time: `${randomTime} minuto${randomTime > 1 ? 's' : ''} atrás` });
      setIsVisible(true);

      setTimeout(() => {
        setIsVisible(false);
      }, 5000); // Popup stays visible for 5 seconds
    };

    const intervalId = setInterval(() => {
      showRandomPopup();
    }, 12000); // Show a new popup every 12 seconds

    // Show the first popup shortly after page load
    const initialTimeout = setTimeout(showRandomPopup, 5000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed bottom-5 left-5 z-50 w-full max-w-sm"
        >
          <div className="bg-card rounded-xl shadow-2xl border border-border/50 p-4">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <div className="flex-grow">
                <p className="font-semibold text-primary">{purchase.name} de {purchase.location}</p>
                <p className="text-sm text-muted-foreground">acabou de adquirir o Aula Mágica.</p>
                <p className="text-xs text-muted-foreground/80 mt-1">{purchase.time}</p>
              </div>
              <button onClick={() => setIsVisible(false)} className="text-muted-foreground hover:text-primary transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SalesPopup;
