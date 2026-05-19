import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);

  const handleNoHover = useCallback(() => {
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;
    setNoPosition({ x: randomX, y: randomY });
  }, []);

  const handleYesClick = () => {
    setAccepted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-invitation flex items-center justify-center p-4 overflow-hidden relative">
      {/* Sparkle decorations */}
      <SparkleDecorations />
      
      {/* Celebration Effect */}
      <AnimatePresence>
        {accepted && <CelebrationEffect />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center relative z-10 max-w-md w-full px-6"
      >
        {/* Ice skate emoji */}
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="text-6xl mb-8"
        >
          ⛸️
        </motion.div>

        {/* Main heading */}
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
          <span className="bg-gradient-to-r from-pink-dark via-pink-medium to-pink-dark bg-clip-text text-transparent">
            Hey Sweetheart!
          </span>
          <span className="ml-2">💕</span>
        </h1>

        {/* Question text */}
        <p className="text-lg text-muted-foreground mb-2">
          Would you like to go
        </p>

        <h2 className="text-5xl md:text-6xl font-display font-bold mb-2">
          <span className="bg-gradient-to-r from-pink-dark via-pink-medium to-accent bg-clip-text text-transparent">
            Ice Skating
          </span>
        </h2>

        <p className="text-lg text-muted-foreground mb-8">
          with me tomorrow?
        </p>

        {/* Emoji row */}
        <div className="flex justify-center gap-4 mb-10">
          <motion.span 
            className="text-3xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0 }}
          >
            🧊
          </motion.span>
          <motion.span 
            className="text-3xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
          >
            ⛸️
          </motion.span>
          <motion.span 
            className="text-3xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.4 }}
          >
            ❄️
          </motion.span>
          <motion.span 
            className="text-3xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
          >
            💖
          </motion.span>
        </div>

        {/* Buttons */}
        {!accepted ? (
          <div className="flex gap-4 justify-center items-center min-h-[80px]">
            <Button
              variant="yes"
              size="lg"
              onClick={handleYesClick}
              className="text-lg px-10 py-6 min-w-[140px]"
            >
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
                No
              </Button>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="text-5xl mb-4"
            >
              💖
            </motion.div>
            <h3 className="text-3xl font-display font-bold text-pink-dark mb-2">
              Yayyyy!
            </h3>
            <p className="text-lg text-muted-foreground">
              See you tomorrow at the ice rink! ⛸️✨
            </p>
          </motion.div>
        )}

        {/* Shy button note */}
        {!accepted && (
          <p className="text-sm text-muted-foreground mt-8 italic">
            (The "No" button is a bit shy... 😜)
          </p>
        )}
      </motion.div>
    </div>
  );
};

const SparkleDecorations = () => {
  const sparklePositions = [
    { top: "5%", left: "10%", delay: 0 },
    { top: "8%", right: "15%", delay: 0.3 },
    { top: "15%", left: "5%", delay: 0.6 },
    { bottom: "20%", left: "8%", delay: 0.2 },
    { bottom: "15%", right: "10%", delay: 0.5 },
    { top: "40%", right: "5%", delay: 0.8 },
    { bottom: "30%", left: "3%", delay: 0.4 },
  ];

  return (
    <>
      {sparklePositions.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-400"
          style={{ 
            top: pos.top, 
            left: pos.left, 
            right: pos.right, 
            bottom: pos.bottom 
          }}
          animate={{ 
            scale: [0.8, 1.2, 0.8], 
            opacity: [0.5, 1, 0.5],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 3, 
            delay: pos.delay 
          }}
        >
          <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
        </motion.div>
      ))}
      {/* Small hearts scattered */}
      <motion.span 
        className="absolute text-pink-medium text-xl"
        style={{ bottom: "25%", left: "12%" }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        💗
      </motion.span>
      <motion.span 
        className="absolute text-pink-medium text-lg"
        style={{ top: "35%", right: "8%" }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
      >
        💕
      </motion.span>
    </>
  );
};

const CelebrationEffect = () => {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    type: 'heart' | 'snowflake' | 'sparkle';
    size: number;
    delay: number;
    duration: number;
  }>>([]);

  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        type: ['heart', 'snowflake', 'sparkle'][Math.floor(Math.random() * 3)] as 'heart' | 'snowflake' | 'sparkle',
        size: Math.random() * 20 + 15,
        delay: Math.random() * 2,
        duration: Math.random() * 3 + 4,
      });
    }
    setParticles(newParticles);
  }, []);

  const getEmoji = (type: 'heart' | 'snowflake' | 'sparkle') => {
    switch (type) {
      case 'heart': return ['💖', '💕', '💗', '❤️', '💝'][Math.floor(Math.random() * 5)];
      case 'snowflake': return ['❄️', '✨', '⭐'][Math.floor(Math.random() * 3)];
      case 'sparkle': return ['✨', '💫', '⭐'][Math.floor(Math.random() * 3)];
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{ 
            left: `${particle.x}%`,
            fontSize: particle.size,
          }}
          initial={{ y: -50, opacity: 0, rotate: 0 }}
          animate={{ 
            y: window.innerHeight + 100, 
            opacity: [0, 1, 1, 0.8, 0],
            rotate: 360,
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {getEmoji(particle.type)}
        </motion.div>
      ))}
      
      {/* Glitter burst effect */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`burst-${i}`}
          className="absolute left-1/2 top-1/2"
          initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
          animate={{ 
            scale: [0, 1, 0.5],
            x: (Math.random() - 0.5) * 400,
            y: (Math.random() - 0.5) * 400,
            opacity: [1, 1, 0]
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.05,
            ease: "easeOut"
          }}
          style={{ fontSize: 24 }}
        >
          {['💖', '✨', '💕', '⭐', '💗'][i % 5]}
        </motion.div>
      ))}
    </div>
  );
};

export default Index;
