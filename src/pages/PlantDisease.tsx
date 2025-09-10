import { ArrowLeft, Bug, Camera, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const PlantDisease = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-destructive to-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-4">
              <a href="/" className="inline-flex items-center text-white/80 hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </a>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Plant Disease & Pest Control</h1>
            <p className="text-xl text-white/90 max-w-3xl">
              Advanced AI-powered disease detection and integrated pest management solutions 
              to protect your crops and maximize yields.
            </p>
          </div>
        </div>

        {/* Coming Soon Content */}
        <div className="section-container">
          <div className="section-content">
            <div className="text-center max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-destructive/10 to-primary/5 rounded-2xl p-12 mb-12">
                <Bug className="h-24 w-24 text-destructive mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Disease Detection Platform Coming Soon
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Revolutionary plant health monitoring system with cutting-edge features:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <Camera className="h-12 w-12 text-destructive mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">AI Image Recognition</h3>
                    <p className="text-muted-foreground text-sm">
                      Instant disease identification through photo analysis
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Treatment Plans</h3>
                    <p className="text-muted-foreground text-sm">
                      Customized treatment recommendations and prevention strategies
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <Bug className="h-12 w-12 text-destructive mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Pest Management</h3>
                    <p className="text-muted-foreground text-sm">
                      Integrated pest control solutions and monitoring systems
                    </p>
                  </div>
                </div>
                
                <Button className="btn-hero">
                  Join Beta Program
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PlantDisease;