require("@nomicfoundation/hardhat-toolbox");
require("@openzeppelin/hardhat-upgrades");
require("dotenv").config();

console.log("URL:", process.env.ALCHEMY_SEPOLIA_URL);
console.log("KEY:", process.env.PRIVATE_KEY ? "loaded" : "missing");

module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: process.env.ALCHEMY_SEPOLIA_URL,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
};