import hre from "hardhat";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const DIDSystem = await hre.ethers.getContractFactory("DIDSystem");
  const didSystem = await DIDSystem.deploy();

  await didSystem.waitForDeployment();

  const address = await didSystem.getAddress();
  console.log(`DIDSystem deployed to: ${address}`);

  // Save the address and ABI to frontend
  const frontendDir = path.join(__dirname, "../../frontend/src/contracts");
  
  if (!fs.existsSync(frontendDir)) {
    fs.mkdirSync(frontendDir, { recursive: true });
  }

  const contractData = {
    address: address,
    abi: JSON.parse(fs.readFileSync(path.join(__dirname, "../artifacts/contracts/DIDSystem.sol/DIDSystem.json"))).abi
  };

  fs.writeFileSync(
    path.join(frontendDir, "DIDSystem.json"),
    JSON.stringify(contractData, null, 2)
  );
  
  console.log("Contract address and ABI exported to frontend.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
