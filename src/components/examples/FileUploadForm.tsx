'use client';

import { useState, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { uploadFile } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button 
      type="submit" 
      disabled={pending}
      className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
        pending
          ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
          : 'bg-purple-500 hover:bg-purple-600 text-white'
      }`}
    >
      {pending ? 'Uploading...' : 'Upload File'}
    </button>
  );
}

export default function FileUploadForm() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
  };
  
  async function handleSubmit(formData: FormData) {
    const result = await uploadFile(null, formData);
    setUploadResult(result);
    if (result.success) {
      formRef.current?.reset();
      setSelectedFile(null);
    }
  }
  
  return (
    <form ref={formRef} action={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="file" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Choose File
        </label>
        <input
          type="file"
          id="file"
          name="file"
          onChange={handleFileChange}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
          accept=".txt,.pdf,.jpg,.jpeg,.png,.gif"
        />
      </div>
      
      {selectedFile && (
        <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">File Details:</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
            <li><strong>Name:</strong> {selectedFile.name}</li>
            <li><strong>Size:</strong> {(selectedFile.size / 1024).toFixed(2)} KB</li>
            <li><strong>Type:</strong> {selectedFile.type || 'Unknown'}</li>
          </ul>
        </div>
      )}
      
      <SubmitButton />
      
      {uploadResult?.error && (
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 px-4 py-3 rounded">
          {uploadResult.error}
        </div>
      )}
      
      {uploadResult?.success && (
        <div className="bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-700 text-green-700 dark:text-green-300 px-4 py-3 rounded">
          <h4 className="font-medium mb-2">File uploaded successfully!</h4>
          <ul className="text-sm space-y-1">
            <li><strong>Name:</strong> {uploadResult.fileInfo?.name}</li>
            <li><strong>Size:</strong> {uploadResult.fileInfo?.size} bytes</li>
            <li><strong>Type:</strong> {uploadResult.fileInfo?.type}</li>
            <li><strong>Uploaded:</strong> {uploadResult.fileInfo?.uploadedAt}</li>
          </ul>
        </div>
      )}
    </form>
  );
}