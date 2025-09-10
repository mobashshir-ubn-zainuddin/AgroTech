import { useState } from 'react';
import { ArrowLeft, CheckCircle, Target, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

interface FormData {
  cropType: string;
  fieldArea: string;
  temperature: string;
  humidity: string;
  moisture: string;
  soilType: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  pH: string;
}

const Fertilizer = () => {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState<FormData>({
    cropType: '',
    fieldArea: '',
    temperature: '',
    humidity: '',
    moisture: '',
    soilType: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    pH: '',
  });

  const [showAdvisory, setShowAdvisory] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAdvisory(true);
    // Smooth scroll to advisory section
    setTimeout(() => {
      document.getElementById('advisory-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const getSampleAdvisory = () => {
    return {
      cropType: formData.cropType || 'Wheat',
      recommendations: [
        'Based on your soil conditions, your field requires balanced nutrition management.',
        'Current nitrogen levels are adequate, but phosphorus needs enhancement.',
        'Potassium levels are within optimal range for crop development.',
        `${t('fertilizer.phLabel', 'pH')} ${formData.pH || '6.5'} ${parseFloat(formData.pH || '6.5') < 6.0 ? t('fertilizer.acidic', 'slightly acidic') : parseFloat(formData.pH || '6.5') > 7.5 ? t('fertilizer.alkaline', 'slightly alkaline') : t('fertilizer.optimal', 'optimal')} ${t('fertilizer.forSelectedCrop', 'for the selected crop type')}.`,
        'Consider organic matter incorporation to improve soil structure.'
      ],
      fertilizers: {
        dap: '120 kg/ha',
        urea: '80 kg/ha',
        potash: '60 kg/ha'
      },
      nutrients: {
        nitrogen: '40 kg/ha additional',
        phosphorus: '25 kg/ha additional',
        potassium: '15 kg/ha additional'
      }
    };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation isHomePage={false} />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent to-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-4">
              <a href="/" className="inline-flex items-center text-white/80 hover:text-white transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                {t('fertilizer.backToHome', 'Back to Home')}
              </a>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('fertilizer.title', 'Fertilizer & Soil Health')}</h1>
            <p className="text-xl text-white/90 max-w-3xl">
              {t('fertilizer.description', 'Optimize your soil nutrition with personalized fertilizer recommendations based on soil analysis.')}
            </p>
          </div>
        </div>

        {/* Input Form Section */}
        <div className="section-container">
          <div className="section-content">
            <div className="max-w-4xl mx-auto">
              <form onSubmit={handleSubmit} className="bg-card rounded-xl shadow-lg p-8 border border-border">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
                  {t('fertilizer.formTitle', 'Soil Analysis & Fertilizer Calculator')}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Crop Type */}
                  <div className="space-y-2">
                    <Label htmlFor="cropType" className="text-foreground font-medium">{t('fertilizer.cropType', 'Crop Type')}</Label>
                    <Input
                      id="cropType"
                      type="text"
                      placeholder={t('fertilizer.cropTypePlaceholder', 'e.g., Wheat, Rice, Corn')}
                      value={formData.cropType}
                      onChange={(e) => handleInputChange('cropType', e.target.value)}
                      required
                    />
                  </div>

                  {/* Field Area */}
                  <div className="space-y-2">
                    <Label htmlFor="fieldArea" className="text-foreground font-medium">{t('fertilizer.fieldArea', 'Area of Field (hectares)')}</Label>
                    <Input
                      id="fieldArea"
                      type="number"
                      placeholder={t('fertilizer.fieldAreaPlaceholder', 'e.g., 2.5')}
                      value={formData.fieldArea}
                      onChange={(e) => handleInputChange('fieldArea', e.target.value)}
                      required
                    />
                  </div>

                  {/* Temperature */}
                  <div className="space-y-2">
                    <Label htmlFor="temperature" className="text-foreground font-medium">{t('fertilizer.temperature', 'Temperature (°C)')}</Label>
                    <Input
                      id="temperature"
                      type="number"
                      placeholder={t('fertilizer.temperaturePlaceholder', 'e.g., 25')}
                      value={formData.temperature}
                      onChange={(e) => handleInputChange('temperature', e.target.value)}
                      required
                    />
                  </div>

                  {/* Humidity */}
                  <div className="space-y-2">
                    <Label htmlFor="humidity" className="text-foreground font-medium">{t('fertilizer.humidity', 'Humidity (%)')}</Label>
                    <Input
                      id="humidity"
                      type="number"
                      placeholder={t('fertilizer.humidityPlaceholder', 'e.g., 65')}
                      value={formData.humidity}
                      onChange={(e) => handleInputChange('humidity', e.target.value)}
                      required
                    />
                  </div>

                  {/* Moisture */}
                  <div className="space-y-2">
                    <Label htmlFor="moisture" className="text-foreground font-medium">{t('fertilizer.soilMoisture', 'Soil Moisture (%)')}</Label>
                    <Input
                      id="moisture"
                      type="number"
                      placeholder={t('fertilizer.soilMoisturePlaceholder', 'e.g., 30')}
                      value={formData.moisture}
                      onChange={(e) => handleInputChange('moisture', e.target.value)}
                      required
                    />
                  </div>

                  {/* Soil Type */}
                  <div className="space-y-2">
                    <Label htmlFor="soilType" className="text-foreground font-medium">{t('fertilizer.soilType', 'Soil Type')}</Label>
                    <Select onValueChange={(value) => handleInputChange('soilType', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder={t('fertilizer.selectSoilType', 'Select soil type')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sandy">{t('fertilizer.soilTypes.sandy', 'Sandy')}</SelectItem>
                        <SelectItem value="loamy">{t('fertilizer.soilTypes.loamy', 'Loamy')}</SelectItem>
                        <SelectItem value="clay">{t('fertilizer.soilTypes.clay', 'Clay')}</SelectItem>
                        <SelectItem value="silty">{t('fertilizer.soilTypes.silty', 'Silty')}</SelectItem>
                        <SelectItem value="peaty">{t('fertilizer.soilTypes.peaty', 'Peaty')}</SelectItem>
                        <SelectItem value="chalky">{t('fertilizer.soilTypes.chalky', 'Chalky')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Nitrogen */}
                  <div className="space-y-2">
                    <Label htmlFor="nitrogen" className="text-foreground font-medium">{t('fertilizer.nitrogen', 'Nitrogen - N (kg/ha)')}</Label>
                    <Input
                      id="nitrogen"
                      type="number"
                      placeholder={t('fertilizer.nitrogenPlaceholder', 'e.g., 50')}
                      value={formData.nitrogen}
                      onChange={(e) => handleInputChange('nitrogen', e.target.value)}
                      required
                    />
                  </div>

                  {/* Phosphorus */}
                  <div className="space-y-2">
                    <Label htmlFor="phosphorus" className="text-foreground font-medium">{t('fertilizer.phosphorus', 'Phosphorus - P (kg/ha)')}</Label>
                    <Input
                      id="phosphorus"
                      type="number"
                      placeholder={t('fertilizer.phosphorusPlaceholder', 'e.g., 20')}
                      value={formData.phosphorus}
                      onChange={(e) => handleInputChange('phosphorus', e.target.value)}
                      required
                    />
                  </div>

                  {/* Potassium */}
                  <div className="space-y-2">
                    <Label htmlFor="potassium" className="text-foreground font-medium">{t('fertilizer.potassium', 'Potassium - K (kg/ha)')}</Label>
                    <Input
                      id="potassium"
                      type="number"
                      placeholder={t('fertilizer.potassiumPlaceholder', 'e.g., 30')}
                      value={formData.potassium}
                      onChange={(e) => handleInputChange('potassium', e.target.value)}
                      required
                    />
                  </div>

                  {/* pH */}
                  <div className="space-y-2">
                    <Label htmlFor="pH" className="text-foreground font-medium">{t('fertilizer.pH', 'Soil pH')}</Label>
                    <Input
                      id="pH"
                      type="number"
                      step="0.1"
                      min="0"
                      max="14"
                      placeholder={t('fertilizer.pHPlaceholder', 'e.g., 6.5')}
                      value={formData.pH}
                      onChange={(e) => handleInputChange('pH', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <Button type="submit" className="btn-hero px-12">
                    <Target className="mr-2 h-5 w-5" />
                    {t('fertilizer.getAdvisory', 'Get Advisory')}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Advisory Output Section */}
        {showAdvisory && (
          <div id="advisory-section" className="section-container bg-gradient-to-br from-accent/5 to-primary/5">
            <div className="section-content">
              <div className="max-w-4xl mx-auto">
                <div className="bg-card rounded-xl shadow-xl p-8 border border-border">
                  <div className="flex items-center mb-6">
                    <CheckCircle className="h-8 w-8 text-accent mr-3" />
                    <h2 className="text-3xl font-bold text-foreground">
                      {t('fertilizer.advisoryReport', 'Fertilizer Advisory Report')}
                    </h2>
                  </div>

                  {(() => {
                    const advisory = getSampleAdvisory();
                    return (
                      <div className="space-y-8">
                        {/* Crop Information */}
                        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 rounded-lg">
                          <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center">
                            <Leaf className="mr-2 h-5 w-5 text-primary" />
                            {t('fertilizer.crop', 'Crop')}: {advisory.cropType}
                          </h3>
                          <p className="text-muted-foreground">
                            {t('fertilizer.area', 'Area')}: {formData.fieldArea} {t('fertilizer.hectares', 'hectares')} | {t('fertilizer.soilTypeLabel', 'Soil Type')}: {formData.soilType || t('fertilizer.notSpecified', 'Not specified')} | {t('fertilizer.phLabel', 'pH')}: {formData.pH || t('fertilizer.notSpecified', 'Not specified')}
                          </p>
                        </div>

                        {/* Recommendations */}
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-4">{t('fertilizer.agriculturalRecommendations', 'Agricultural Recommendations')}</h3>
                          <div className="bg-muted/50 p-6 rounded-lg">
                            <ul className="space-y-2">
                              {advisory.recommendations.map((rec, index) => (
                                <li key={index} className="flex items-start text-foreground">
                                  <span className="text-accent mr-2 font-bold">•</span>
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Fertilizer Requirements */}
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-4">{t('fertilizer.fertilizerRequirements', 'Fertilizer Requirements')}</h3>
                            <div className="space-y-3">
                              <div className="bg-card border border-border p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="font-medium text-foreground">{t('fertilizer.dap', 'DAP')}:</span>
                                  <span className="text-primary font-semibold">{advisory.fertilizers.dap}</span>
                                </div>
                              </div>
                              <div className="bg-card border border-border p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="font-medium text-foreground">{t('fertilizer.urea', 'Urea')}:</span>
                                  <span className="text-primary font-semibold">{advisory.fertilizers.urea}</span>
                                </div>
                              </div>
                              <div className="bg-card border border-border p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="font-medium text-foreground">{t('fertilizer.potash', 'Potash')}:</span>
                                  <span className="text-primary font-semibold">{advisory.fertilizers.potash}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-4">{t('fertilizer.additionalNutrientNeeds', 'Additional Nutrient Needs')}</h3>
                            <div className="space-y-3">
                              <div className="bg-card border border-border p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="font-medium text-foreground">{t('fertilizer.nitrogenFull', 'Nitrogen (N)')}:</span>
                                  <span className="text-accent font-semibold">{advisory.nutrients.nitrogen}</span>
                                </div>
                              </div>
                              <div className="bg-card border border-border p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="font-medium text-foreground">{t('fertilizer.phosphorusFull', 'Phosphorus (P)')}:</span>
                                  <span className="text-accent font-semibold">{advisory.nutrients.phosphorus}</span>
                                </div>
                              </div>
                              <div className="bg-card border border-border p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="font-medium text-foreground">{t('fertilizer.potassiumFull', 'Potassium (K)')}:</span>
                                  <span className="text-accent font-semibold">{advisory.nutrients.potassium}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="text-center pt-6 border-t border-border">
                          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button onClick={() => window.print()} className="btn-section">
                              {t('fertilizer.printReport', 'Print Report')}
                            </Button>
                            <Button 
                              onClick={() => {
                                setShowAdvisory(false);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              variant="outline"
                              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                            >
                              {t('fertilizer.newAnalysis', 'New Analysis')}
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Fertilizer;