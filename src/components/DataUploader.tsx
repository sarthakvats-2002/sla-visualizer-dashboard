import React, { useState, useRef } from 'react';
import { Upload, X, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import Papa from 'papaparse';
import type { UploadedData } from '../types';

interface DataUploaderProps {
  isOpen: boolean;
  onClose: () => void;
  onDataUpload: (data: UploadedData) => void;
}

const DataUploader: React.FC<DataUploaderProps> = ({
  isOpen,
  onClose,
  onDataUpload,
}) => {
  const [files, setFiles] = useState<{
    transport?: File;
    mh?: File;
    fm?: File;
    dh?: File;
  }>({});
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const fileInputRefs = {
    transport: useRef<HTMLInputElement>(null),
    mh: useRef<HTMLInputElement>(null),
    fm: useRef<HTMLInputElement>(null),
    dh: useRef<HTMLInputElement>(null),
  };

  if (!isOpen) return null;

  const handleFileSelect = (type: keyof typeof files, file: File) => {
    setFiles((prev) => ({ ...prev, [type]: file }));
    setError(null);
    setSuccess(false);
  };

  const handleUpload = async () => {
    if (Object.keys(files).length === 0) {
      setError('Please select at least one file to upload');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const uploadedData: UploadedData = {};

      for (const [type, file] of Object.entries(files)) {
        if (file) {
          const result = await parseCSV(file);
          uploadedData[type as keyof UploadedData] = result;
        }
      }

      onDataUpload(uploadedData);
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setFiles({});
        setSuccess(false);
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse files');
    } finally {
      setUploading(false);
    }
  };

  const parseCSV = (file: File): Promise<any[]> => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.errors.length > 0) {
            reject(new Error(`CSV parse error: ${results.errors[0].message}`));
          } else {
            resolve(results.data);
          }
        },
        error: (error) => reject(error),
      });
    });
  };

  const dataTypes = [
    { key: 'transport' as const, label: 'Transport Data', color: 'primary' },
    { key: 'mh' as const, label: 'Mother Hub Data', color: 'purple' },
    { key: 'fm' as const, label: 'Fulfillment Data', color: 'pink' },
    { key: 'dh' as const, label: 'Delivery Hub Data', color: 'orange' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-white">Upload Data</h2>
            <p className="text-sm text-slate-400 mt-1">
              Upload CSV files for each data category
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* File Upload Sections */}
          {dataTypes.map(({ key, label, color }) => (
            <div key={key} className="space-y-2">
              <label className="block text-sm font-semibold text-slate-200">
                {label}
              </label>
              <div className="flex gap-2">
                <input
                  ref={fileInputRefs[key]}
                  type="file"
                  accept=".csv,.json"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileSelect(key, file);
                  }}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRefs[key].current?.click()}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span className="text-sm">
                    {files[key] ? files[key].name : 'Choose file...'}
                  </span>
                </button>
                {files[key] && (
                  <button
                    onClick={() =>
                      setFiles((prev) => {
                        const newFiles = { ...prev };
                        delete newFiles[key];
                        return newFiles;
                      })
                    }
                    className="px-3 py-2 bg-danger-500/20 hover:bg-danger-500/30 text-danger-400 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Info Box */}
          <div className="bg-primary-500/10 border border-primary-500/30 rounded-lg p-4">
            <div className="flex gap-3">
              <FileText className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-slate-300 space-y-2">
                <p className="font-semibold text-primary-400">
                  File Format Requirements:
                </p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>Files must be in CSV or JSON format</li>
                  <li>CSV files should have headers matching the data structure</li>
                  <li>Refer to the sample files for exact column names</li>
                  <li>You can upload one or multiple data files</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-danger-500/10 border border-danger-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 text-danger-400">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{error}</span>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-success-500/10 border border-success-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 text-success-400">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">
                  Data uploaded successfully!
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-slate-700">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpload}
            disabled={uploading || Object.keys(files).length === 0}
            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-500 hover:to-purple-500 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all"
          >
            {uploading ? 'Uploading...' : 'Upload Data'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataUploader;

