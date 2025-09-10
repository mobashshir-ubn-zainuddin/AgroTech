import { ArrowLeft, Sprout, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

interface FormData {
  seasonType: string;
  fieldArea: string;
  temperature: string;
  humidity: string;
  soilMoisture: string;
  soilType: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  pH: string;
}

const CropAdvisory = () => {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState<FormData>({
    seasonType: '',
    fieldArea: '',
    temperature: '',
    humidity: '',
    soilMoisture: '',
    soilType: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    pH: ''
  });
  
  const [showAdvisory, setShowAdvisory] = useState(false);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSelectChange = (name: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAdvisory(true);
    
    // Smooth scroll to results
    setTimeout(() => {
      document.getElementById('advisory-results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };
  return (
    <div className="min-h-screen bg-background">
      <Navigation isHomePage={false} />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-4">
              <a href="/" className="inline-flex items-center text-white/80 hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                {t('cropAdvisory.backToHome', 'Back to Home')}
              </a>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('cropAdvisory.title', 'Crop Advisory')}</h1>
            <p className="text-xl text-white/90 max-w-3xl">
              {t('cropAdvisory.description', 'Get personalized crop recommendations and expert advice tailored to your specific farming conditions.')}
            </p>
          </div>
        </div>

        {/* Input Form Section */}
        <div className="section-container py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">{t('cropAdvisory.formTitle', 'Enter Your Farm Details')}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Season Type */}
                <div className="space-y-2">
                  <Label htmlFor="seasonType">{t('cropAdvisory.seasonType', 'Season Type')}</Label>
                  <Select 
                    value={formData.seasonType} 
                    onValueChange={(value) => handleSelectChange('seasonType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t('cropAdvisory.selectSeason', 'Select season')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kharif">{t('cropAdvisory.kharif', 'Kharif')}</SelectItem>
                      <SelectItem value="rabi">{t('cropAdvisory.rabi', 'Rabi')}</SelectItem>
                      <SelectItem value="zaid">{t('cropAdvisory.zaid', 'Zaid')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Area of Field */}
                <div className="space-y-2">
                  <Label htmlFor="fieldArea">{t('cropAdvisory.fieldArea', 'Area of Field (hectares)')}</Label>
                  <Input
                    id="fieldArea"
                    name="fieldArea"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder={t('cropAdvisory.fieldAreaPlaceholder', 'Enter area in hectares')}
                    value={formData.fieldArea}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Temperature */}
                <div className="space-y-2">
                  <Label htmlFor="temperature">{t('cropAdvisory.temperature', 'Temperature (°C)')}</Label>
                  <Input
                    id="temperature"
                    name="temperature"
                    type="number"
                    step="0.1"
                    placeholder={t('cropAdvisory.temperaturePlaceholder', 'Enter temperature')}
                    value={formData.temperature}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Humidity */}
                <div className="space-y-2">
                  <Label htmlFor="humidity">{t('cropAdvisory.humidity', 'Humidity (%)')}</Label>
                  <Input
                    id="humidity"
                    name="humidity"
                    type="number"
                    min="0"
                    max="100"
                    placeholder={t('cropAdvisory.humidityPlaceholder', 'Enter humidity percentage')}
                    value={formData.humidity}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Soil Moisture */}
                <div className="space-y-2">
                  <Label htmlFor="soilMoisture">{t('cropAdvisory.soilMoisture', 'Soil Moisture (%)')}</Label>
                  <Input
                    id="soilMoisture"
                    name="soilMoisture"
                    type="number"
                    min="0"
                    max="100"
                    placeholder={t('cropAdvisory.soilMoisturePlaceholder', 'Enter soil moisture percentage')}
                    value={formData.soilMoisture}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Soil Type */}
                <div className="space-y-2">
                  <Label htmlFor="soilType">{t('cropAdvisory.soilType', 'Soil Type')}</Label>
                  <Select 
                    value={formData.soilType} 
                    onValueChange={(value) => handleSelectChange('soilType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t('cropAdvisory.selectSoilType', 'Select soil type')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sandy">{t('cropAdvisory.sandy', 'Sandy')}</SelectItem>
                      <SelectItem value="loamy">{t('cropAdvisory.loamy', 'Loamy')}</SelectItem>
                      <SelectItem value="clay">{t('cropAdvisory.clay', 'Clay')}</SelectItem>
                      <SelectItem value="silt">{t('cropAdvisory.silt', 'Silt')}</SelectItem>
                      <SelectItem value="chalky">{t('cropAdvisory.chalky', 'Chalky')}</SelectItem>
                      <SelectItem value="peaty">{t('cropAdvisory.peaty', 'Peaty')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Nitrogen */}
                <div className="space-y-2">
                  <Label htmlFor="nitrogen">{t('cropAdvisory.nitrogen', 'Nitrogen (N) (kg/ha)')}</Label>
                  <Input
                    id="nitrogen"
                    name="nitrogen"
                    type="number"
                    min="0"
                    placeholder={t('cropAdvisory.nitrogenPlaceholder', 'Enter nitrogen content')}
                    value={formData.nitrogen}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Phosphorus */}
                <div className="space-y-2">
                  <Label htmlFor="phosphorus">{t('cropAdvisory.phosphorus', 'Phosphorus (P) (kg/ha)')}</Label>
                  <Input
                    id="phosphorus"
                    name="phosphorus"
                    type="number"
                    min="0"
                    placeholder={t('cropAdvisory.phosphorusPlaceholder', 'Enter phosphorus content')}
                    value={formData.phosphorus}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* Potassium */}
                <div className="space-y-2">
                  <Label htmlFor="potassium">{t('cropAdvisory.potassium', 'Potassium (K) (kg/ha)')}</Label>
                  <Input
                    id="potassium"
                    name="potassium"
                    type="number"
                    min="0"
                    placeholder={t('cropAdvisory.potassiumPlaceholder', 'Enter potassium content')}
                    value={formData.potassium}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                {/* pH Level */}
                <div className="space-y-2">
                  <Label htmlFor="pH">{t('cropAdvisory.pH', 'pH Level (0-14)')}</Label>
                  <Input
                    id="pH"
                    name="pH"
                    type="number"
                    step="0.1"
                    min="0"
                    max="14"
                    placeholder={t('cropAdvisory.pHPlaceholder', 'Enter pH level')}
                    value={formData.pH}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <Button type="submit" className="w-full md:w-auto">
                  {t('cropAdvisory.getAdvisory', 'Get Advisory')}
                </Button>
              </div>
            </form>
          </div>
        </div>
        
        {/* Advisory Output Section */}
        {showAdvisory && (
          <div id="advisory-results" className="section-container py-12 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="border-primary/20 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                  <div className="flex items-center gap-3">
                    <Sprout className="h-8 w-8 text-primary" />
                    <div>
                      <CardTitle>{t('cropAdvisory.advisoryResults', 'Crop Advisory Results')}</CardTitle>
                    <CardDescription>{t('cropAdvisory.basedOnInfo', 'Based on your provided information')}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold flex items-center gap-2">
                        <Leaf className="h-5 w-5 text-primary" /> 
                        {t('cropAdvisory.recommendedCrop', 'Recommended Crop')}
                      </h3>
                      <p className="text-lg font-medium mt-2 text-primary">Wheat</p>
                    </div>
                    
                    <div className="border-t pt-4">
                      <h3 className="text-xl font-semibold mb-2">{t('cropAdvisory.advisory', 'Advisory')}</h3>
                      <p className="text-muted-foreground">
                        Suitable for sowing wheat under current soil and weather conditions. 
                        Apply balanced fertilizer based on soil test reports. The soil conditions 
                        indicate good potential for wheat cultivation with proper management practices.
                      </p>
                    </div>
                    
                    <div className="bg-primary/5 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">{t('cropAdvisory.farmingRecommendations', 'Farming Recommendations')}</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        <li>Maintain soil moisture between 60-70% for optimal growth</li>
                        <li>Consider adding organic matter to improve soil structure</li>
                        <li>Monitor for common wheat pests such as aphids and rust</li>
                        <li>Plan for irrigation during critical growth stages</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="flex justify-between border-t pt-6">
                  <p className="text-sm text-muted-foreground">
                    {t('cropAdvisory.disclaimer', 'This is a preliminary recommendation. Consult with local agricultural experts for detailed guidance.')}
                  </p>
                  <Button variant="outline" onClick={() => window.print()}>{t('cropAdvisory.printReport', 'Print Report')}</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default CropAdvisory;