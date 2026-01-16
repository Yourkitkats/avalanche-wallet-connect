import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "dotenv/config";

console.log("DEBUG RPC_URL =", process.env.RPC_URL);
console.log("DEBUG PRIVATE_KEY =", process.env.PRIVATE_KEY);
console.log("DEBUG PK LENGTH =", process.env.PRIVATE_KEY?.length);

const config: HardhatUserConfig = {
  solidity: "0.8.20",
  networks: {
    avalancheFuji: {
      url: process.env.RPC_URL,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};

export default config;
