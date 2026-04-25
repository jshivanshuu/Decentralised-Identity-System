import { useState } from 'react';
import { getContract } from '../utils/contract';
import { uploadToIPFS } from '../utils/ipfs';
import { UploadCloud } from 'lucide-react';

export default function UploadCredential({ wallet }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      setLoading(true);
      setStatus({ type: 'info', message: 'Uploading to IPFS...' });
      
      const ipfsHash = await uploadToIPFS(file);
      
      setStatus({ type: 'info', message: 'Confirming transaction in MetaMask...' });
      const contract = await getContract(wallet.signer);
      const tx = await contract.addCredential(ipfsHash);
      
      setStatus({ type: 'info', message: 'Waiting for transaction to be mined...' });
      await tx.wait();
      
      setStatus({ type: 'success', message: 'Credential uploaded successfully!' });
      setFile(null);
      e.target.reset();
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', message: error.message || 'An error occurred during upload.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Upload Credential</h2>
      
      <div className="glass-panel">
        <form onSubmit={handleUpload}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-400 mb-2">
              Select Document
            </label>
            <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-slate-800/50 transition-colors cursor-pointer relative">
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => setFile(e.target.files[0])}
                required
              />
              <div className="flex flex-col items-center">
                <UploadCloud className="w-12 h-12 text-slate-500 mb-3" />
                {file ? (
                  <span className="text-blue-400 font-medium">{file.name}</span>
                ) : (
                  <>
                    <span className="text-slate-300 font-medium mb-1">Click or drag file to upload</span>
                    <span className="text-slate-500 text-sm">PNG, JPG, PDF up to 10MB</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {status.message && (
            <div className={`mb-6 p-4 rounded-lg text-sm border ${
              status.type === 'error' ? 'bg-red-900/30 border-red-800 text-red-400' : 
              status.type === 'success' ? 'bg-green-900/30 border-green-800 text-green-400' : 
              'bg-blue-900/30 border-blue-800 text-blue-400'
            }`}>
              {status.message}
            </div>
          )}

          <button 
            type="submit" 
            disabled={!file || loading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Upload to Blockchain'}
          </button>
        </form>
      </div>
    </div>
  );
}
