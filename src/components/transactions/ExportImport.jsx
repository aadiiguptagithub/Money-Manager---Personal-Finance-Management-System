import { useState, useRef } from 'react';
import { Download, Upload, X, AlertCircle, CheckCircle, FileText } from 'lucide-react';
import transactionService from '../../services/transactionService';

const ExportImport = ({ onImportSuccess }) => {
    const [isImportOpen, setIsImportOpen] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const [importResult, setImportResult] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleExport = async () => {
        try {
            setIsExporting(true);
            const response = await transactionService.exportTransactions();
            
            // Create blob and download
            const blob = new Blob([response.data], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Export failed:', error);
            alert('Export failed. Please try again.');
        } finally {
            setIsExporting(false);
        }
    };

    const handleFileSelect = (event) => {
        const file = event.target.files[0];
        if (file) {
            if (!file.name.toLowerCase().endsWith('.csv')) {
                alert('Please select a CSV file');
                return;
            }
            setSelectedFile(file);
            setImportResult(null);
        }
    };

    const handleImport = async () => {
        if (!selectedFile) {
            alert('Please select a file first');
            return;
        }

        try {
            setIsImporting(true);
            const result = await transactionService.importTransactions(selectedFile);
            setImportResult(result.data);
            
            if (result.data.successCount > 0) {
                onImportSuccess?.();
            }
        } catch (error) {
            console.error('Import failed:', error);
            setImportResult({
                totalProcessed: 0,
                successCount: 0,
                errors: ['Import failed: ' + (error.response?.data?.message || error.message)]
            });
        } finally {
            setIsImporting(false);
        }
    };

    const resetImport = () => {
        setSelectedFile(null);
        setImportResult(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="flex gap-3">
            {/* Export Button */}
            <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-500 text-white rounded-lg transition-colors"
            >
                <Download className="w-4 h-4" />
                {isExporting ? 'Exporting...' : 'Export CSV'}
            </button>

            {/* Import Button */}
            <button
                onClick={() => setIsImportOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
                <Upload className="w-4 h-4" />
                Import CSV
            </button>

            {/* Import Modal */}
            {isImportOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsImportOpen(false)} />
                    
                    <div className="relative w-full max-w-md backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-2xl p-6">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white">Import Transactions</h3>
                            <button
                                onClick={() => {
                                    setIsImportOpen(false);
                                    resetImport();
                                }}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-white" />
                            </button>
                        </div>

                        {/* File Upload */}
                        {!importResult && (
                            <div className="space-y-4">
                                <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center">
                                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                    <p className="text-white mb-2">Select CSV file to import</p>
                                    <p className="text-sm text-gray-400 mb-4">
                                        Format: Title, Description, Amount, Type, Category, Date, PaymentMethod, Tags
                                    </p>
                                    
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".csv"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />
                                    
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                                    >
                                        Choose File
                                    </button>
                                </div>

                                {selectedFile && (
                                    <div className="bg-white/10 rounded-lg p-4">
                                        <p className="text-white text-sm">
                                            Selected: {selectedFile.name}
                                        </p>
                                        <p className="text-gray-400 text-xs">
                                            Size: {(selectedFile.size / 1024).toFixed(1)} KB
                                        </p>
                                    </div>
                                )}

                                <div className="flex gap-3">
                                    <button
                                        onClick={handleImport}
                                        disabled={!selectedFile || isImporting}
                                        className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-500 text-white px-4 py-2 rounded-lg transition-colors"
                                    >
                                        {isImporting ? 'Importing...' : 'Import'}
                                    </button>
                                    <button
                                        onClick={() => setIsImportOpen(false)}
                                        className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Import Results */}
                        {importResult && (
                            <div className="space-y-4">
                                <div className="text-center">
                                    {importResult.successCount > 0 ? (
                                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                    ) : (
                                        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                                    )}
                                    
                                    <h4 className="text-lg font-semibold text-white mb-2">
                                        Import {importResult.successCount > 0 ? 'Completed' : 'Failed'}
                                    </h4>
                                    
                                    <div className="text-sm text-gray-300 space-y-1">
                                        <p>Successfully imported: {importResult.successCount} transactions</p>
                                        <p>Errors: {importResult.errors?.length || 0}</p>
                                    </div>
                                </div>

                                {importResult.errors && importResult.errors.length > 0 && (
                                    <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 max-h-40 overflow-y-auto">
                                        <h5 className="text-red-300 font-medium mb-2">Errors:</h5>
                                        <ul className="text-sm text-red-200 space-y-1">
                                            {importResult.errors.map((error, index) => (
                                                <li key={index}>• {error}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="flex gap-3">
                                    <button
                                        onClick={resetImport}
                                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                                    >
                                        Import Another File
                                    </button>
                                    <button
                                        onClick={() => {
                                            setIsImportOpen(false);
                                            resetImport();
                                        }}
                                        className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExportImport;