import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ConnectWallet from './components/ConnectWallet';
import Dashboard from './components/Dashboard';
import UploadCredential from './components/UploadCredential';
import IssuerPage from './components/IssuerPage';
import VerificationPage from './components/VerificationPage';

function App() {
  const [wallet, setWallet] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col font-sans">
        <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 p-4 sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <div className="text-xl font-bold tracking-tight text-blue-400">
              <Link to="/">Nexus DID</Link>
            </div>
            <div className="flex gap-6">
              <Link to="/" className="hover:text-blue-400 transition-colors">Dashboard</Link>
              <Link to="/upload" className="hover:text-blue-400 transition-colors">Upload</Link>
              <Link to="/issuer" className="hover:text-blue-400 transition-colors">Issuer</Link>
              <Link to="/verify" className="hover:text-blue-400 transition-colors">Verify Public</Link>
            </div>
            <div>
              {wallet ? (
                <span className="text-sm font-mono bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                  {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                </span>
              ) : (
                <span className="text-sm text-slate-400">Not Connected</span>
              )}
            </div>
          </div>
        </nav>

        <main className="flex-grow container mx-auto p-4 py-8">
          {!wallet ? (
            <ConnectWallet setWallet={setWallet} />
          ) : (
            <Routes>
              <Route path="/" element={<Dashboard wallet={wallet} />} />
              <Route path="/upload" element={<UploadCredential wallet={wallet} />} />
              <Route path="/issuer" element={<IssuerPage wallet={wallet} />} />
              <Route path="/verify" element={<VerificationPage />} />
            </Routes>
          )}
        </main>
      </div>
    </Router>
  );
}

export default App;
