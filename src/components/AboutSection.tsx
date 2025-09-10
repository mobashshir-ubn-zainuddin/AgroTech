import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Leaf, TrendingUp, Shield } from 'lucide-react';
import aboutImage from '@/assets/about-farming.jpg';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <TrendingUp className="h-6 w-6 text-primary" />,
      title: "Real-time Market Data",
      description: "Get up-to-date pricing information for optimal selling decisions"
    },
    {
      icon: <Leaf className="h-6 w-6 text-primary" />,
      title: "Soil Health Monitoring",
      description: "Advanced analysis to maintain and improve your soil quality"
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "Pest & Disease Control",
      description: "Early detection and treatment recommendations for crop protection"
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="section-container bg-gradient-to-b from-background to-secondary/20">
      <div className="section-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={`space-y-8 ${isVisible ? 'fade-in-up animate' : 'fade-in-up'}`}>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About <span className="text-primary">AgroTech</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                This comprehensive platform provides farmers with cutting-edge tools and insights to maximize 
                crop yields, optimize resource usage, and make data-driven decisions. From real-time market 
                prices to advanced soil health analysis, we're revolutionizing modern agriculture through 
                technology and innovation.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our mission is to bridge the gap between traditional farming practices and modern technology, 
                empowering farmers with the knowledge and tools they need to succeed in today's competitive 
                agricultural landscape.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`flex items-start space-x-4 ${isVisible ? `fade-in-up animate stagger-${index + 1}` : 'fade-in-up'}`}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className={`grid grid-cols-2 gap-6 pt-8 ${isVisible ? 'fade-in-up animate stagger-4' : 'fade-in-up'}`}>
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support Available</div>
              </div>
              <div className="text-center p-4 bg-accent/5 rounded-lg">
                <div className="text-2xl font-bold text-accent">AI-Powered</div>
                <div className="text-sm text-muted-foreground">Analytics</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className={`${isVisible ? 'fade-in-up animate stagger-2' : 'fade-in-up'}`}>
            <div className="relative">
              <img 
                src={aboutImage} 
                alt="Modern Farming Technology" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
              
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-xs">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-8 w-8 text-accent" />
                  <div>
                    <div className="font-semibold text-foreground">Smart Monitoring</div>
                    <div className="text-sm text-muted-foreground">Real-time crop health tracking</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;