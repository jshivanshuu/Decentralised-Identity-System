import { ethers } from 'ethers';

// Wait until the ABI is generated and saved to this location
import contractData from '../contracts/DIDSystem.json' assert { type: "json" };

export const getContract = async (signerOrProvider) => {
  return new ethers.Contract(contractData.address, contractData.abi, signerOrProvider);
};

export const connectWallet = async () => {
  if (!window.ethereum) throw new Error("No crypto wallet found. Please install it.");
  await window.ethereum.request({ method: "eth_requestAccounts" });
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const address = await signer.getAddress();
  return { signer, address };
};
