import { useState } from 'react';
import { getContract } from '../utils/contract';
import { ethers } from 'ethers';
import { Search, FileText, CheckCircle, Clock } from 'lucide-react';

export default function VerificationPage() {
  const [address, setAddress] = useState('');
  const [credentials, setCredentials] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!address) return;

    try {
      setLoading(true);
      setError('');
      setCredentials(null);

      // We don't need a signer for a read-only call, just a provider.
      // Assuming MetaMask is available to provide the network connection.
      if (!window.ethereum) throw new Error("Please install a Web3 wallet like MetaMask to read from the blockchain.");
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = await getContract(provider);
      
      const creds = await contract.getCredentials(address);
      setCredentials(creds);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to fetch credentials. Please check the address and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-4">Public Verification Portal</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Verify the authenticity of user credentials directly on the blockchain. 
          Enter a user's Decentralised Identifier (DID) to view their credential status.
        </p>
      </div>

      <div className="glass-panel mb-8">
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter DID (e.g., 0x...)"
              className="input-field pl-10"
              required
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary whitespace-nowrap">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {error && <div className="mt-4 text-red-400 text-sm">{error}</div>}
      </div>

      {credentials && (
        <div>
          <h3 className="text-xl font-semibold mb-4">Results for {address.slice(0,6)}...{address.slice(-4)}</h3>
          {credentials.length === 0 ? (
            <div className="text-slate-400 text-center py-8 bg-slate-900/30 rounded-xl border border-slate-800">
              No credentials found for this address.
            </div>
          ) : (
            <div className="grid gap-4">
              {credentials.map((cred, idx) => (
                <div key={idx} className="glass-panel flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="bg-slate-800 p-3 rounded-lg">
                      <FileText className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="font-semibold">Credential #{idx}</div>
                      <a 
                        href={`https://ipfs.io/ipfs/${cred.ipfsHash}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-blue-400 hover:underline break-all"
                      >
                        ipfs://{cred.ipfsHash.slice(0, 12)}...
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                    <div className="text-sm">
                      <span className="text-slate-400 block text-xs">Issuer</span>
                      <span className="font-mono">{cred.issuer === '0x0000000000000000000000000000000000000000' ? 'None' : cred.issuer.slice(0, 8) + '...'}</span>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${cred.verified ? 'bg-green-900/30 text-green-400 border border-green-800/50' : 'bg-amber-900/30 text-amber-400 border border-amber-800/50'}`}>
                      {cred.verified ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                      {cred.verified ? 'Verified' : 'Pending'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
