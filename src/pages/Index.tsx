import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Heart, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);

  const handleNoHover = useCallback(() => {
    const randomX = (Math.random() - 0.5) * 400;
    const randomY = (Math.random() - 0.5) * 400;
    setNoPosition({ x: randomX, y: randomY });
  }, []);

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="min-h-screen bg-gradient-invitation flex items-center justify-center p-4 overflow-hidden">
        <Snowflakes />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-8xl mb-6"
          >
            💖
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-display text-foreground mb-4">
            Yayyyy!
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            See you tomorrow at the ice rink! ⛸️
          </p>
          <motion.div
            className="mt-8 flex justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                className="text-3xl"
              >
                💕
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-invitation flex items-center justify-center p-4 overflow-hidden relative">
      <Snowflakes />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-card/80 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-invitation max-w-lg w-full text-center relative z-10"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-6xl mb-6"
        >
          ⛸️
        </motion.div>
        
        <h1 className="text-3xl md:text-4xl font-display text-foreground mb-2">
          Hey Priyanka! 💖
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          Would you like to go ice skating with me tomorrow?
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center min-h-[100px]">
          <Button
            variant="yes"
            size="lg"
            onClick={handleYesClick}
            className="text-lg px-8 py-6"
          >
            <Heart className="w-5 h-5 mr-2" />
            Yes! 💕
          </Button>
          
          <motion.div
            animate={{ x: noPosition.x, y: noPosition.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Button
              variant="no"
              size="lg"
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              className="text-lg px-8 py-6"
            >
              No 😢
            </Button>
          </motion.div>
        </div>
        
        <p className="text-sm text-muted-foreground mt-8 italic">
          (The no button is shy... it keeps running away! 🏃‍♀️)
        </p>
      </motion.div>
    </div>
  );
};

const Snowflakes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/30"
          initial={{
            x: Math.random() * window.innerWidth,
            y: -20,
          }}
          animate={{
            y: window.innerHeight + 20,
            rotate: 360,
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
          style={{
            left: `${Math.random() * 100}%`,
          }}
        >
          <Snowflake className="w-4 h-4 md:w-6 md:h-6" />
        </motion.div>
      ))}
    </div>
  );
};

export default Index;
