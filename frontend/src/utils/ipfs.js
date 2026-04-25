export const uploadToIPFS = async (file) => {
  const pinataJWT = import.meta.env.VITE_PINATA_JWT;
  
  if (!pinataJWT) {
    console.warn("No Pinata JWT provided, simulating IPFS upload.");
    return `QmSimulatedHash${Date.now()}`;
  }

  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${pinataJWT}`,
      },
      body: formData,
    });

    const resData = await res.json();
    if (resData.IpfsHash) {
      return resData.IpfsHash;
    } else {
      throw new Error(resData.error?.details || "Failed to upload to IPFS");
    }
  } catch (error) {
    console.error("Error uploading to Pinata:", error);
    throw error;
  }
};
