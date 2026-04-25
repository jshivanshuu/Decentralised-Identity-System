import { useState } from 'react';
import { getContract } from '../utils/contract';
import { ShieldCheck } from 'lucide-react';

export default function IssuerPage({ wallet }) {
  const [address, setAddress] = useState('');
  const [index, setIndex] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!address || index === '') return;

    try {
      setLoading(true);
      setStatus({ type: 'info', message: 'Confirming verification in MetaMask...' });
      
      const contract = await getContract(wallet.signer);
      const tx = await contract.verifyCredential(address, parseInt(index));
      
      setStatus({ type: 'info', message: 'Waiting for transaction to be mined...' });
      await tx.wait();
      
      setStatus({ type: 'success', message: 'Credential verified successfully!' });
      setAddress('');
      setIndex('');
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', message: error.message || 'Verification failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheck className="w-8 h-8 text-blue-400" />
        <h2 className="text-2xl font-bold">Issuer Portal</h2>
      </div>
      
      <div className="glass-panel">
        <p className="text-slate-400 mb-6">
          Verify user credentials on the blockchain. Once verified, your address will be permanently recorded as the issuer.
        </p>

        <form onSubmit={handleVerify}>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">User Address (DID)</label>
              <input 
                type="text" 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="0x..."
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Credential Index</label>
              <input 
                type="number" 
                value={index}
                onChange={(e) => setIndex(e.target.value)}
                placeholder="0"
                min="0"
                className="input-field"
                required
              />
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
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify Credential'}
          </button>
        </form>
      </div>
    </div>
  );
}
