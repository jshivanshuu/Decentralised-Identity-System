import { useState } from 'react';
import { connectWallet } from '../utils/contract';
import { Wallet } from 'lucide-react';

export default function ConnectWallet({ setWallet }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    try {
      setLoading(true);
      setError('');
      const walletData = await connectWallet();
      setWallet(walletData);
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="glass-panel text-center max-w-md w-full">
        <div className="bg-blue-600/20 p-4 rounded-full w-20 h-20 mx-auto flex items-center justify-center mb-6">
          <Wallet className="w-10 h-10 text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Decentralised Identity</h1>
        <p className="text-slate-400 mb-8">Connect your Web3 wallet to manage your credentials securely.</p>
        
        <button 
          onClick={handleConnect}
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 text-lg py-3"
        >
          {loading ? 'Connecting...' : 'Connect MetaMask'}
        </button>
        
        {error && (
          <div className="mt-4 p-3 bg-red-900/30 border border-red-800 text-red-400 rounded-lg text-sm">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
