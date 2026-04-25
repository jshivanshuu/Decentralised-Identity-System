import { useState, useEffect } from 'react';
import { getContract } from '../utils/contract';
import { FileText, CheckCircle, Clock, Copy, ExternalLink, RefreshCw, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard({ wallet }) {
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedDID, setCopiedDID] = useState(false);
  const [copiedHash, setCopiedHash] = useState(null);

  const fetchCredentials = async () => {
    try {
      setRefreshing(true);
      const contract = await getContract(wallet.signer);
      const creds = await contract.getCredentials(wallet.address);
      setCredentials(creds);
    } catch (error) {
      console.error("Failed to fetch credentials:", error);
    } finally {
      setLoading(false);
      setTimeout(() => setRefreshing(false), 500);
    }
  };

  useEffect(() => {
    fetchCredentials();
  }, [wallet]);

  const copyToClipboard = (text, type, index = null) => {
    navigator.clipboard.writeText(text);
    if (type === 'did') {
      setCopiedDID(true);
      setTimeout(() => setCopiedDID(false), 2000);
    } else if (type === 'hash') {
      setCopiedHash(index);
      setTimeout(() => setCopiedHash(null), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {/* DID Section */}
      <div className="glass-panel mb-8 relative group hover:border-blue-500/50 transition-all duration-300">
        <div className="absolute inset-0 bg-blue-500/5 blur-xl rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="relative">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-semibold text-slate-300 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Your Decentralised Identifier (DID)
            </h2>
            <button 
              onClick={() => copyToClipboard(wallet.address, 'did')}
              className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 text-sm bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600"
            >
              {copiedDID ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {copiedDID ? <span className="text-green-400">Copied!</span> : <span>Copy</span>}
            </button>
          </div>
          <div className="font-mono text-lg break-all bg-slate-950 p-4 rounded-lg border border-slate-800 shadow-inner text-blue-100">
            {wallet.address}
          </div>
        </div>
      </div>

      {/* Credentials Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Credentials</h2>
        <button 
          onClick={fetchCredentials}
          disabled={refreshing || loading}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-blue-400' : ''}`} />
          Refresh
        </button>
      </div>
      
      {/* Credentials List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 space-y-4">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
          <div className="text-slate-400 animate-pulse">Loading your digital credentials...</div>
        </div>
      ) : credentials.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center py-16 text-center border-dashed border-2 hover:border-blue-500/50 transition-colors">
          <div className="bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-slate-900">
            <FileText className="w-10 h-10 text-slate-500" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">No Credentials Yet</h3>
          <p className="text-slate-400 max-w-md mb-6">You haven't uploaded any credentials to your DID. Secure your first document on the blockchain.</p>
          <Link to="/upload" className="btn-primary flex items-center gap-2 shadow-lg shadow-blue-500/20">
            Upload a Credential
          </Link>
        </div>
      ) : (
        <div className="grid gap-5">
          {credentials.map((cred, idx) => (
            <div 
              key={idx} 
              className="glass-panel group hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-slate-700 transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-5 w-full md:w-auto">
                <div className="bg-slate-800 p-4 rounded-xl group-hover:bg-blue-900/30 transition-colors">
                  <FileText className="w-7 h-7 text-blue-400 group-hover:text-blue-300" />
                </div>
                <div>
                  <div className="font-bold text-lg text-white mb-1">Credential #{idx}</div>
                  <div className="flex items-center gap-3">
                    <a 
                      href={`https://ipfs.io/ipfs/${cred.ipfsHash}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 group/link"
                    >
                      ipfs://{cred.ipfsHash.slice(0, 10)}...
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                    </a>
                    <button 
                      onClick={() => copyToClipboard(cred.ipfsHash, 'hash', idx)}
                      className="text-slate-500 hover:text-slate-300 transition-colors"
                      title="Copy IPFS Hash"
                    >
                      {copiedHash === idx ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center w-full md:w-auto justify-between md:justify-end gap-8 bg-slate-900/50 md:bg-transparent p-4 md:p-0 rounded-lg">
                <div className="text-sm">
                  <span className="text-slate-500 uppercase tracking-wider text-xs font-semibold block mb-1">Issuer Address</span>
                  <span className="font-mono text-slate-300">
                    {cred.issuer === '0x0000000000000000000000000000000000000000' 
                      ? <span className="text-slate-600">Pending Verification</span> 
                      : `${cred.issuer.slice(0, 6)}...${cred.issuer.slice(-4)}`}
                  </span>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold shadow-inner ${
                  cred.verified 
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20 shadow-green-500/10' 
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-amber-500/10'
                }`}>
                  {cred.verified ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                  {cred.verified ? 'Verified' : 'Pending'}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
