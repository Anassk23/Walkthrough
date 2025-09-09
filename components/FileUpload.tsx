import React, { useCallback, useState } from 'react';
import { UploadCloudIcon, FileIcon, TrashIcon } from './IconComponents';

interface FileUploadProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
}

// A whitelist of MIME types that the Gemini API can reliably process.
const SUPPORTED_MIME_TYPES = [
  'text/plain',
  'text/markdown',
  'text/csv',
  'application/json',
  'text/html',
  'text/xml',
  'application/xml',
  'text/javascript',
  'text/css',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // Support for .docx
];


const FileUpload: React.FC<FileUploadProps> = ({ files, onFilesChange }) => {
  const [rejectedFiles, setRejectedFiles] = useState<{ file: File; reason: string }[]>([]);
  
  const processNewFiles = useCallback((newFiles: File[]) => {
    const accepted: File[] = [];
    const rejected: { file: File; reason: string }[] = [];

    newFiles.forEach(file => {
      // Check if the file's MIME type is in our supported list.
      if (SUPPORTED_MIME_TYPES.includes(file.type)) {
        accepted.push(file);
      } else {
        rejected.push({ file, reason: 'Unsupported file type' });
      }
    });

    // Update the parent component with only the accepted files.
    if (accepted.length > 0) {
      onFilesChange([...files, ...accepted]);
    }
    
    // Update local state to show the user which files were just rejected.
    setRejectedFiles(rejected);
  }, [files, onFilesChange]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      processNewFiles(Array.from(event.target.files));
    }
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      processNewFiles(Array.from(event.dataTransfer.files));
      event.dataTransfer.clearData();
    }
  }, [processNewFiles]);

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    onFilesChange(newFiles);
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Upload Source Documents</h2>
      <label 
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        htmlFor="file-upload" 
        className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <UploadCloudIcon className="w-10 h-10 mb-3 text-gray-400" />
          <p className="mb-2 text-sm text-gray-500">
            <span className="font-semibold">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">DOCX, Plain text, MD, CSV, JSON, etc.</p>
        </div>
        <input id="file-upload" type="file" className="hidden" multiple onChange={handleFileChange} />
      </label>

      {rejectedFiles.length > 0 && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
           <h3 className="text-md font-medium text-red-800 mb-2">Some files were not added:</h3>
           <ul className="space-y-1 text-sm text-red-700">
            {rejectedFiles.map((rejection, index) => (
              <li key={index} className="flex items-center justify-between">
                <span className="truncate" title={rejection.file.name}>{rejection.file.name}</span>
                <span className="font-semibold ml-2 flex-shrink-0">{rejection.reason}</span>
              </li>
            ))}
           </ul>
        </div>
      )}
      
      {files.length > 0 && (
        <div className="mt-6">
          <h3 className="text-md font-medium text-gray-700 mb-2">Accepted files:</h3>
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li key={index} className="flex items-center justify-between p-2 bg-gray-100 rounded-md text-sm">
                <div className="flex items-center space-x-2 overflow-hidden">
                    <FileIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    <span className="truncate" title={file.name}>{file.name}</span>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="p-1 text-gray-500 hover:text-red-600 rounded-full hover:bg-red-100 transition-colors"
                  aria-label={`Remove ${file.name}`}
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FileUpload;