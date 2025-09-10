import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Leaf, MessageSquare, Bug, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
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

  const services = [
    {
      icon: <TrendingUp className="h-12 w-12 text-primary" />,
      title: "Market Price",
      description: "Access real-time market prices for crops, commodities, and agricultural products. Make informed selling decisions with comprehensive pricing analytics and market trends.",
      link: "/market-price",
      gradient: "from-primary/10 to-primary/5"
    },
    {
      icon: <Leaf className="h-12 w-12 text-accent" />,
      title: "Fertilizer & Soil Health",
      description: "Get personalized fertilizer recommendations and comprehensive soil health analysis. Optimize your soil nutrition for maximum crop yields and sustainable farming.",
      link: "/fertilizer",
      gradient: "from-accent/10 to-accent/5"
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-primary" />,
      title: "Crop Advisory",
      description: "Receive expert crop advisory services tailored to your specific needs. Get guidance on planting schedules, crop selection, and best farming practices.",
      link: "/crop-advisory",
      gradient: "from-primary/10 to-primary/5"
    },
    {
      icon: <Bug className="h-12 w-12 text-destructive" />,
      title: "Plant Disease & Pest Control",
      description: "Early detection and treatment of plant diseases and pest infestations. Protect your crops with AI-powered diagnosis and targeted treatment recommendations.",
      link: "/plant-disease",
      gradient: "from-destructive/10 to-destructive/5"
    }
  ];

  return (
    <section ref={sectionRef} className="section-container">
      <div className="section-content">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up animate' : 'fade-in-up'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive agricultural solutions designed to empower farmers with the tools 
            and insights needed for successful modern farming.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`service-card bg-gradient-to-br ${service.gradient} ${
                isVisible ? `fade-in-up animate stagger-${index + 1}` : 'fade-in-up'
              }`}
            >
              <div className="mb-6">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <a href={service.link}>
                <Button className="btn-section group w-full sm:w-auto">
                  View More
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 ${isVisible ? 'fade-in-up animate stagger-4' : 'fade-in-up'}`}>
          <div className="bg-gradient-to-r from-primary to-accent p-8 rounded-2xl text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Farm?</h3>
            <p className="text-xl mb-6 text-white/90">
              Join thousands of farmers who are already using our platform to optimize their operations.
            </p>
            <Button className="bg-white text-primary hover:bg-white/90 px-8 py-3 font-semibold">
              Get Started Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;