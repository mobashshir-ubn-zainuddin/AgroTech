import { ArrowLeft, Bug, Upload, Leaf, AlertCircle, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const PlantDisease = () => {
  const { t } = useTranslation();
  
  const [plantFile, setPlantFile] = useState<File | null>(null);
  const [pestFile, setPestFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<{
    disease: string;
    disease_analysis: string[];
    pest_detected: string;
    pest_analysis: string[];
  } | null>(null);
  
  const handlePlantFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPlantFile(e.target.files[0]);
    }
  };
  
  const handlePestFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPestFile(e.target.files[0]);
    }
  };
  
  // Function to convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // Remove the data URL prefix (e.g., 'data:image/jpeg;base64,')
          const base64String = reader.result.split(',')[1];
          resolve(base64String);
        } else {
          reject(new Error('Failed to convert file to base64'));
        }
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async () => {
    // Reset previous results and errors
    setError(null);
    setAnalysisResults(null);
    setIsLoading(true);
    
    try {
      // Check if at least one file is uploaded
      if (!plantFile && !pestFile) {
        throw new Error('Please upload at least one image (plant or pest)');
      }
      
      // Convert files to base64
      const plantImageBase64 = plantFile ? await fileToBase64(plantFile) : '';
      const pestImageBase64 = pestFile ? await fileToBase64(pestFile) : '';
      
      // Prepare request payload
      const payload = {
        plant_image_base64: plantImageBase64,
        pest_image_base64: pestImageBase64
      };
      
      // Make API call to FastAPI backend
      const response = await fetch('http://localhost:8000/classify-disease', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }
      
      const data = await response.json();
      setAnalysisResults(data);
      
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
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
              {t('plantDisease.identifyIssueQuestion', 'Upload images to identify your plant issue')}
            </h2>
            
            {/* Input Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Plant Image Upload */}
              <Card className="transition-all hover:shadow-md">
                <CardHeader className="text-center pb-2">
                  <Leaf className="h-10 w-10 text-primary mx-auto" />
                  <CardTitle className="text-lg mt-2">🌿 {t('plantDisease.plantImageUpload', 'Plant Image Upload')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 mb-2">
                      <Upload className="h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500 mb-2 text-center">
                        {plantFile ? plantFile.name : t('plantDisease.uploadPlantPhoto', 'Upload a photo of your plant')}
                      </p>
                      <Input 
                        type="file" 
                        accept="image/*" 
                        className="max-w-xs" 
                        onChange={handlePlantFileChange}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Pest Image Upload */}
              <Card className="transition-all hover:shadow-md">
                <CardHeader className="text-center pb-2">
                  <Bug className="h-10 w-10 text-primary mx-auto" />
                  <CardTitle className="text-lg mt-2">🐛 {t('plantDisease.pestImageUpload', 'Pest Image Upload')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 mb-2">
                      <Upload className="h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500 mb-2 text-center">
                        {pestFile ? pestFile.name : t('plantDisease.uploadPestPhoto', 'Upload a photo of the pest')}
                      </p>
                      <Input 
                        type="file" 
                        accept="image/*" 
                        className="max-w-xs" 
                        onChange={handlePestFileChange}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            

            
            {/* Error Alert */}
            {error && (
              <div className="mb-6">
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              </div>
            )}
            
            {/* Analyze Button */}
            <div className="flex justify-center">
              <Button 
                size="lg" 
                onClick={handleSubmit}
                className="px-8 py-6 text-lg font-medium"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {t('plantDisease.analyzing', 'Analyzing...')}
                  </>
                ) : (
                  t('plantDisease.analyze', 'Analyze')
                )}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        {analysisResults && (
          <div id="results-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Analysis Results</h2>
            
            {/* Success Alert */}
            <Alert className="mb-6 border-green-500 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertTitle className="text-green-800">Analysis Complete</AlertTitle>
              <AlertDescription className="text-green-700">
                We've analyzed your images and identified potential issues. Review the detailed findings below.
              </AlertDescription>
            </Alert>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Disease Analysis Card */}
              {plantFile && analysisResults.disease && (
                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <Leaf className="h-8 w-8 text-primary mt-1" />
                      <div>
                        <CardTitle>Plant Disease Analysis</CardTitle>
                        <CardDescription className="text-lg font-medium mt-2">
                          Detected: {analysisResults.disease}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Analysis & Recommendations:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {analysisResults.disease_analysis.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Pest Analysis Card */}
              {pestFile && analysisResults.pest_detected && (
                <Card className="border-l-4 border-l-destructive">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <Bug className="h-8 w-8 text-destructive mt-1" />
                      <div>
                        <CardTitle>Pest Analysis</CardTitle>
                        <CardDescription className="text-lg font-medium mt-2">
                          Detected: {analysisResults.pest_detected}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Analysis & Control Measures:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {analysisResults.pest_analysis.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default PlantDisease;