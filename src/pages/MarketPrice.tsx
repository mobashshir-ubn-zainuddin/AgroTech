import { ArrowLeft, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const MarketPrice = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-4">
              <a href="/" className="inline-flex items-center text-white/80 hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </a>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Market Price Analytics</h1>
            <p className="text-xl text-white/90 max-w-3xl">
              Stay ahead with real-time market prices, comprehensive analytics, and data-driven insights 
              for all major crops and agricultural commodities.
            </p>
          </div>
        </div>

        {/* Coming Soon Content */}
        <div className="section-container">
          <div className="section-content">
            <div className="text-center max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-primary/10 to-accent/5 rounded-2xl p-12 mb-12">
                <TrendingUp className="h-24 w-24 text-primary mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Market Price Dashboard Coming Soon
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We're building a comprehensive market price platform that will provide you with:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <DollarSign className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Real-time Prices</h3>
                    <p className="text-muted-foreground text-sm">
                      Live market rates for crops, commodities, and agricultural products
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Price Analytics</h3>
                    <p className="text-muted-foreground text-sm">
                      Historical trends, forecasts, and market analysis tools
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Smart Alerts</h3>
                    <p className="text-muted-foreground text-sm">
                      Personalized notifications for optimal selling opportunities
                    </p>
                  </div>
                </div>
                
                <Button className="btn-hero">
                  Get Notified When Available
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

export default MarketPrice;