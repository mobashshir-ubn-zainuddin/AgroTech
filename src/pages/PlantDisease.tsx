import { ArrowLeft, Bug, Camera, Mic, Upload, Leaf, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const PlantDisease = () => {
  const { t } = useTranslation();
  
  const [activeInput, setActiveInput] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  
  const handleInputSelect = (inputType: string) => {
    setActiveInput(inputType);
    setShowResults(false);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setActiveInput('upload');
    }
  };
  
  const handleSubmit = () => {
    // In a real app, this would process the input and get results from an API
    // For now, we'll just show the placeholder results
    setShowResults(true);
    
    // Smooth scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation isHomePage={false} />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-destructive to-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-4">
              <a href="/" className="inline-flex items-center text-white/80 hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                {t('plantDisease.backToHome', 'Back to Home')}
              </a>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('plantDisease.title', 'Plant Disease & Pest Control')}</h1>
            <p className="text-xl text-white/90 max-w-3xl">
              {t('plantDisease.description', 'Identify and treat plant diseases and pest infestations with AI-powered diagnosis and targeted recommendations.')}
            </p>
          </div>
        </div>

        {/* Input Options Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-gradient-to-br from-destructive/10 to-primary/5 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
              {t('plantDisease.identifyIssueQuestion', 'How would you like to identify your plant issue?')}
            </h2>
            
            {/* Input Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {/* Upload Image */}
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${activeInput === 'upload' ? 'ring-2 ring-primary' : ''}`}
                onClick={() => handleInputSelect('upload')}
              >
                <CardHeader className="text-center pb-2">
                  <Upload className="h-10 w-10 text-primary mx-auto" />
                  <CardTitle className="text-lg mt-2">{t('plantDisease.imageUpload', 'Image Upload')}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription>{t('plantDisease.uploadPhoto', 'Upload a photo of your plant')}</CardDescription>
                </CardContent>
              </Card>
              
              {/* Capture Image */}
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${activeInput === 'capture' ? 'ring-2 ring-primary' : ''}`}
                onClick={() => handleInputSelect('capture')}
              >
                <CardHeader className="text-center pb-2">
                  <Camera className="h-10 w-10 text-primary mx-auto" />
                  <CardTitle className="text-lg mt-2">{t('plantDisease.camera', 'Camera')}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription>{t('plantDisease.takePhoto', 'Take a photo with your camera')}</CardDescription>
                </CardContent>
              </Card>
              
              {/* Voice Input */}
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${activeInput === 'voice' ? 'ring-2 ring-primary' : ''}`}
                onClick={() => handleInputSelect('voice')}
              >
                <CardHeader className="text-center pb-2">
                  <Mic className="h-10 w-10 text-primary mx-auto" />
                  <CardTitle className="text-lg mt-2">{t('plantDisease.voiceInput', 'Voice Input')}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription>{t('plantDisease.describeByVoice', 'Describe the symptoms by voice')}</CardDescription>
                </CardContent>
              </Card>
              
              {/* Text Input */}
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${activeInput === 'text' ? 'ring-2 ring-primary' : ''}`}
                onClick={() => handleInputSelect('text')}
              >
                <CardHeader className="text-center pb-2">
                  <Leaf className="h-10 w-10 text-primary mx-auto" />
                  <CardTitle className="text-lg mt-2">{t('plantDisease.textInput', 'Text Input')}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription>{t('plantDisease.typeSymptoms', 'Type the symptoms you observe')}</CardDescription>
                </CardContent>
              </Card>
            </div>
            
            {/* Active Input Area */}
            <div className="mb-8">
              {activeInput === 'upload' && (
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-medium mb-4">{t('plantDisease.uploadImageTitle', 'Upload an image of your plant')}</h3>
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 mb-4">
                    <Upload className="h-12 w-12 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500 mb-2">
                      {file ? file.name : t('plantDisease.dragDropImage', 'Drag and drop your image here, or click to browse')}
                    </p>
                    <Input 
                      type="file" 
                      accept="image/*" 
                      className="max-w-xs" 
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
              )}
              
              {activeInput === 'capture' && (
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-medium mb-4">{t('plantDisease.takePhotoTitle', 'Take a photo with your camera')}</h3>
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 mb-4">
                    <Camera className="h-12 w-12 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500 mb-4">{t('plantDisease.cameraButtonInfo', 'Click the button below to access your camera')}</p>
                    <Button variant="outline">
                      <Camera className="mr-2" /> {t('plantDisease.openCamera', 'Open Camera')}
                    </Button>
                  </div>
                </div>
              )}
              
              {activeInput === 'voice' && (
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-medium mb-4">{t('plantDisease.voiceDescriptionTitle', 'Describe the symptoms by voice')}</h3>
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 mb-4">
                    <Mic className="h-12 w-12 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500 mb-4">{t('plantDisease.voiceButtonInfo', 'Click the button and start speaking')}</p>
                    <Button variant="outline">
                      <Mic className="mr-2" /> {t('plantDisease.startRecording', 'Start Recording')}
                    </Button>
                  </div>
                </div>
              )}
              
              {activeInput === 'text' && (
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-medium mb-4">{t('plantDisease.textDescriptionTitle', 'Describe the symptoms you observe')}</h3>
                  <Textarea 
                    placeholder={t('plantDisease.textPlaceholder', 'Example: Yellow spots on tomato leaves, curling edges, small white insects underneath...')}
                    className="min-h-[120px] mb-4"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                  />
                </div>
              )}
            </div>
            
            {/* Submit Button */}
            {activeInput && (
              <div className="flex justify-center">
                <Button 
                  size="lg" 
                  onClick={handleSubmit}
                  className="px-8 py-6 text-lg font-medium"
                >
                  {t('plantDisease.getResults', 'Get Results')}
                </Button>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        {showResults && (
          <div id="results-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Analysis Results</h2>
            
            <Card className="mb-12 border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <AlertCircle className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <CardTitle>Diagnosis</CardTitle>
                    <CardDescription className="text-lg font-medium mt-2">
                      Possible Disease: Leaf Rust
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Recommendation:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Apply copper-based fungicide as soon as possible</li>
                    <li>Remove and destroy infected leaves</li>
                    <li>Improve air circulation around plants</li>
                    <li>Water at the base of plants to avoid wetting leaves</li>
                    <li>Consider resistant varieties for future plantings</li>
                  </ul>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full sm:w-auto">
                  View Detailed Report
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default PlantDisease;