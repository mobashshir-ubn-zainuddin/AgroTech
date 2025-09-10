import { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-agriculture.jpg';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      <img 
        src={heroImage} 
        alt="Modern Agriculture" 
        className="hero-background"
      />
      <div className="hero-overlay" />
      
      <div className={`hero-content ${isVisible ? 'fade-in-up animate' : 'fade-in-up'}`}>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Growing the Future with
          <span className="text-accent block">Smart Agriculture</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
          Empowering farmers with real-time market insights, soil health monitoring, 
          crop advisory services, and advanced pest control solutions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={scrollToAbout}
            className="btn-hero group"
          >
            Explore Platform
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          
          <Button 
            variant="outline"
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 px-6 py-3"
          >
            <Play className="mr-2 h-5 w-5" />
            Watch Demo
          </Button>
        </div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent">50K+</div>
            <div className="text-white/80">Active Farmers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent">1M+</div>
            <div className="text-white/80">Acres Monitored</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent">99%</div>
            <div className="text-white/80">Uptime Guarantee</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;