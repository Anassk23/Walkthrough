
import React, { useState, useEffect } from 'react';
import { WalkthroughData, TestingStep } from '../types';
import { PlusIcon, TrashIcon } from './IconComponents';

interface WalkthroughFormProps {
  initialData: WalkthroughData;
}

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
    <h2 className="text-2xl font-bold text-sky-800 border-b-2 border-sky-600 pb-2 mb-6">{title}</h2>
);

const FormInput: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; name: string; rightLabel?: string; rightValue?: string; onRightChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; rightName?: string }> = ({ label, value, onChange, name, rightLabel, rightValue, onRightChange, rightName }) => (
    <div className="flex space-x-4 items-center">
        <label className="w-28 font-semibold text-gray-700 flex-shrink-0">{label}:</label>
        <input type="text" name={name} value={value} onChange={onChange} className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500" />
        {rightLabel && rightName && (
             <>
                <label className="font-semibold text-gray-700 flex-shrink-0">{rightLabel}:</label>
                <input type="text" name={rightName} value={rightValue} onChange={onRightChange} className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500" />
             </>
        )}
    </div>
);

const FormTextArea: React.FC<{ value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; name: string; rows?: number }> = ({ value, onChange, name, rows = 5 }) => (
    <textarea name={name} value={value} onChange={onChange} rows={rows} className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500"></textarea>
);


const WalkthroughForm: React.FC<WalkthroughFormProps> = ({ initialData }) => {
  const [data, setData] = useState<WalkthroughData>(initialData);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...data.testingSteps];
    newSteps[index] = { ...newSteps[index], action: value };
    setData(prev => ({ ...prev, testingSteps: newSteps }));
  };

  const addStep = () => {
    setData(prev => ({ ...prev, testingSteps: [...prev.testingSteps, { action: '' }] }));
  };

  const removeStep = (index: number) => {
    const newSteps = data.testingSteps.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, testingSteps: newSteps }));
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border border-gray-200 w-full">
        <div className="bg-sky-700 text-white p-4 -m-8 md:-m-12 mb-8 rounded-t-lg">
            <h1 className="text-3xl font-bold">Walkthrough Document</h1>
        </div>

        <div className="space-y-4 mb-10 p-4 border border-gray-200 rounded-md">
            <FormInput label="Title" name="title" value={data.title} onChange={handleChange} />
            <FormInput label="SIRtracker #" name="sirtrackerNo" value={data.sirtrackerNo} onChange={handleChange} />
            <FormInput label="Client" name="client" value={data.client} onChange={handleChange} />
            <FormInput 
                label="Product" 
                name="product" 
                value={data.product} 
                onChange={handleChange}
                rightLabel="System Tested in"
                rightName="systemTestedIn"
                rightValue={data.systemTestedIn}
                onRightChange={handleChange}
            />
            <FormInput label="Author" name="author" value={data.author} onChange={handleChange} />
        </div>
        
        <div className="space-y-12">
            <section>
                <SectionHeader title="Objectives" />
                <div className="text-gray-700 space-y-2 text-base">
                    <p>The walkthrough document is created by Quorum resources during the issue resolution process to provide an overview of the issue being resolved and to document from a functional perspective the steps to test the issue. The walkthrough document serves the following objectives:</p>
                    <ol className="list-decimal list-inside pl-4 space-y-1">
                        <li>Provide a reference guide on product functionality for our engineering team.</li>
                        <li>Provides documentation to review and confirm changes being requested before they are checked in.</li>
                        <li>Provides documentation for the Build Testing Group to understand the changes and scope of the issue in order to thoroughly test.</li>
                    </ol>
                </div>
            </section>
            
            <section>
                <SectionHeader title="Issue Description" />
                <FormTextArea name="issueDescription" value={data.issueDescription} onChange={handleChange} />
            </section>

            <section>
                <SectionHeader title="Resolution" />
                <FormTextArea name="resolution" value={data.resolution} onChange={handleChange} />
            </section>
            
            <section>
                <SectionHeader title="Testing Preparation" />
                <h3 className="text-xl font-semibold text-sky-700 mb-3">Configuration</h3>
                <FormTextArea name="testingPreparationConfig" value={data.testingPreparationConfig} onChange={handleChange} rows={3}/>
                <h3 className="text-xl font-semibold text-sky-700 mt-6 mb-3">Data</h3>
                <FormTextArea name="testingPreparationData" value={data.testingPreparationData} onChange={handleChange} rows={3}/>
            </section>

            <section>
                <SectionHeader title="Testing" />
                <FormTextArea name="testing" value={data.testing} onChange={handleChange} rows={2}/>
            </section>

             <section>
                <SectionHeader title="Testing Steps" />
                <div className="w-full">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="w-16 p-2 text-left font-semibold text-gray-700 border border-gray-300">Step</th>
                                <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">Action</th>
                                <th className="w-16 p-2 text-center font-semibold text-gray-700 border border-gray-300"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.testingSteps.map((step, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="p-2 text-center align-top font-medium text-gray-600 border border-gray-300">{index + 1}</td>
                                    <td className="p-0 border border-gray-300">
                                        <textarea 
                                            value={step.action} 
                                            onChange={(e) => handleStepChange(index, e.target.value)}
                                            className="w-full p-2 border-0 rounded-none focus:ring-2 focus:ring-inset focus:ring-sky-500"
                                            rows={2}
                                        />
                                    </td>
                                    <td className="p-2 text-center align-middle border border-gray-300">
                                        <button onClick={() => removeStep(index)} className="text-gray-400 hover:text-red-600">
                                            <TrashIcon className="w-5 h-5"/>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <button onClick={addStep} className="mt-4 flex items-center space-x-2 px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
                       <PlusIcon className="w-5 h-5" />
                       <span>Add Step</span>
                    </button>
                </div>
            </section>
            
             <section>
                <SectionHeader title="Testing Results" />
                <FormTextArea name="testingResults" value={data.testingResults} onChange={handleChange} />
            </section>

             <section>
                <SectionHeader title="Before" />
                <FormTextArea name="before" value={data.before} onChange={handleChange} />
            </section>
        </div>

        <footer className="text-center text-gray-400 text-sm mt-12 pt-8 border-t border-gray-200">
            ©{new Date().getFullYear()} Quorum. Private and confidential. For internal use only.
        </footer>
    </div>
  );
};

export default WalkthroughForm;
