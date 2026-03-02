import { motion } from 'motion/react';
import { Menu, X, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const storedLikes = parseInt(localStorage.getItem('portfolioLikes') || '0');
    const userLiked = localStorage.getItem('portfolioUserLiked') === 'true';
    setLikes(storedLikes);
    setIsLiked(userLiked);
  }, []);

  const handleLike = () => {
    const newLikes = isLiked ? likes - 1 : likes + 1;
    setLikes(newLikes);
    localStorage.setItem('portfolioLikes', newLikes.toString());
    localStorage.setItem('portfolioUserLiked', (!isLiked).toString());
    setIsLiked(!isLiked);
  };

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Journey', id: 'pricing' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-5xl px-6"
    >
      <div className="glass rounded-[2rem] px-8 py-4 flex items-center justify-between shadow-2xl backdrop-blur-2xl">
        {/* Logo */}
        <motion.div
          onClick={() => scrollToSection('home')}
          className="text-2xl font-black tracking-tighter cursor-pointer group"
        >
          JK
          <span className="text-primary/20 group-hover:text-primary transition-colors">.</span>
          E
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-xs font-bold uppercase tracking-widest text-primary/60 hover:text-primary transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full transition-all group-hover:w-1"></span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Like Counter */}
          <motion.button
            onClick={handleLike}
            whileTap={{ scale: 0.9 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${isLiked ? 'bg-primary text-white' : 'glass hover:bg-white'
              }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            <span>{likes}</span>
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-primary"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, y: 10, scale: 1 } : { opacity: 0, y: -20, scale: 0.95 }}
        className={`md:hidden absolute top-full left-6 right-6 mt-4 p-6 glass rounded-[2.5rem] flex flex-col gap-4 shadow-2xl pointer-events-none ${isOpen ? 'pointer-events-auto' : ''}`}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="text-lg font-bold p-4 rounded-2xl hover:bg-white transition-colors text-left"
          >
            {item.name}
          </button>
        ))}
      </motion.div>
    </motion.nav>
  );
}
