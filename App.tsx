import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import SalesforceInput from './components/SalesforceInput';
import DescriptionInput from './components/DescriptionInput';
import WalkthroughForm from './components/WalkthroughForm';
import Loader from './components/Loader';
import { generateWalkthrough } from './services/geminiService';
import { WalkthroughData } from './types';

// FIX: This file was empty, causing a module resolution error in index.tsx.
// Implemented the main application component with a default export.

const initialWalkthroughData: WalkthroughData = {
  title: '',
  sirtrackerNo: '',
  client: '',
  product: '',
  systemTestedIn: '',
  author: '',
  issueDescription: '',
  resolution: '',
  testingPreparationConfig: '',
  testingPreparationData: '',
  testing: '',
  testingSteps: [{ action: '' }],
  testingResults: '',
  before: '',
};

function App() {
  const [files, setFiles] = useState<File[]>([]);
  const [salesforceUrl, setSalesforceUrl] = useState('');
  const [description, setDescription] = useState('');
  const [walkthroughData, setWalkthroughData] = useState<WalkthroughData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (files.length === 0 && !description) {
      setError('Please upload at least one document or provide a description.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setWalkthroughData(null);

    try {
      const data = await generateWalkthrough(files, salesforceUrl, description);
      setWalkthroughData(data);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setFiles([]);
    setSalesforceUrl('');
    setDescription('');
    setWalkthroughData(null);
    setError(null);
    setIsLoading(false);
  }

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-sky-800">AI-Powered Walkthrough Generator</h1>
          <p className="text-gray-600 mt-1">
            Automate the creation of technical walkthrough documents from source files.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!walkthroughData && !isLoading && (
            <div className="max-w-3xl mx-auto space-y-8">
              <FileUpload files={files} onFilesChange={setFiles} />
              <SalesforceInput url={salesforceUrl} onUrlChange={setSalesforceUrl} />
              <DescriptionInput description={description} onDescriptionChange={setDescription} />
              
              {error && (
                <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-md" role="alert">
                  <p className="font-bold">Error:</p>
                  <p>{error}</p>
                </div>
              )}

              <div className="text-center">
                 <button
                    onClick={handleGenerate}
                    disabled={files.length === 0 && !description}
                    className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg shadow-lg hover:bg-sky-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-sky-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
                  >
                   Generate Walkthrough
                  </button>
              </div>
            </div>
        )}

        {isLoading && <Loader message="Generating Document..." />}

        {walkthroughData && (
          <div className="max-w-5xl mx-auto">
             <div className="text-center mb-8">
                <button
                    onClick={handleReset}
                    className="px-6 py-2 bg-gray-500 text-white font-semibold rounded-md hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
                  >
                   Start Over
                </button>
              </div>
            <WalkthroughForm initialData={walkthroughData} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
