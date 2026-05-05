import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const contractAddress = "YOUR_CONTRACT_ADDRESS";

const abi = [
  "function stake(uint256)",
  "function claim()",
  "function earned(address) view returns(uint256)"
];

function App() {
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [reward, setReward] = useState("");
  const [contract, setContract] = useState(null);

  // 🔗 Connect Wallet
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Install MetaMask!");
        return;
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      await provider.send("eth_requestAccounts", []);

      const signer = provider.getSigner();
      const address = await signer.getAddress();
      setAccount(address);

      const stakingContract = new ethers.Contract(
        contractAddress,
        abi,
        signer
      );

      setContract(stakingContract);

    } catch (err) {
      console.error(err);
      alert("Connection failed");
    }
  };

  // 💰 Stake
  const stake = async () => {
    if (!contract) return alert("Connect wallet first");

    try {
      const wei = ethers.utils.parseEther(amount);

      const tx = await contract.stake(wei);
      await tx.wait();

      alert("Staked successfully!");

    } catch (err) {
      console.error(err);
      alert("Stake failed");
    }
  };

  // 🎁 Claim rewards
  const claim = async () => {
    if (!contract) return alert("Connect wallet first");

    try {
      const tx = await contract.claim();
      await tx.wait();

      alert("Rewards claimed!");

    } catch (err) {
      console.error(err);
      alert("Claim failed");
    }
  };

  // 📊 Check rewards
  const checkRewards = async () => {
    if (!contract) return alert("Connect wallet first");

    try {
      const r = await contract.earned(account);
      setReward(ethers.utils.formatEther(r));

    } catch (err) {
      console.error(err);
      alert("Error fetching rewards");
    }
  };

  return (
    <div className="container">

      <h1>💰 Staking DApp</h1>

      <button onClick={connectWallet}>
        {account ? "Connected" : "Connect MetaMask"}
      </button>

      <p>{account}</p>

      {/* Stake */}
      <div className="card">
        <h2>Stake Tokens</h2>

        <input
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={stake}>Stake</button>
      </div>

      {/* Rewards */}
      <div className="card">
        <h2>Rewards</h2>

        <button onClick={checkRewards}>Check Rewards</button>
        <p>{reward} Tokens</p>

        <button onClick={claim}>Claim</button>
      </div>

    </div>
  );
}

export default App;