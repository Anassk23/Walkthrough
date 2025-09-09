import React from 'react';

// FIX: This file was empty. Created the DescriptionInput component.
interface DescriptionInputProps {
  description: string;
  onDescriptionChange: (description: string) => void;
}

const DescriptionInput: React.FC<DescriptionInputProps> = ({ description, onDescriptionChange }) => {
  return (
    <div className="w-full max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Brief Issue Description</h2>
      <textarea
        value={description}
        onChange={(e) => onDescriptionChange(e.target.value)}
        placeholder="Provide a brief description of the issue or the goal of the walkthrough..."
        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
        rows={4}
        aria-label="Brief Issue Description"
      />
      <p className="mt-2 text-xs text-gray-500">
        This description will guide the AI in generating the document sections.
      </p>
    </div>
  );
};

export default DescriptionInput;
