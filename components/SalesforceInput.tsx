import React from 'react';
import { LinkIcon } from './IconComponents';

interface SalesforceInputProps {
  url: string;
  onUrlChange: (url: string) => void;
}

const SalesforceInput: React.FC<SalesforceInputProps> = ({ url, onUrlChange }) => {
  return (
    <div className="w-full max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Salesforce Case Link (Optional)</h2>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <LinkIcon className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="url"
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          placeholder="https://your-instance.salesforce.com/..."
          className="w-full p-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
          aria-label="Salesforce Case URL"
        />
      </div>
      <p className="mt-2 text-xs text-gray-500">
        Providing a link helps the AI accurately generate the issue description.
      </p>
    </div>
  );
};

export default SalesforceInput;