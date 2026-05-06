import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const contractAddress = "YOUR_VESTING_CONTRACT";
const tokenAddress = "YOUR_TOKEN_ADDRESS";

const abi = [
  "function createVesting(address,uint256,uint256)",
  "function claim()",
  "function claimable(address) view returns(uint256)"
];

const tokenABI = [
  "function approve(address spender, uint256 amount)"
];

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);

  const [user, setUser] = useState("");
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [claimable, setClaimable] = useState("");

  // 🔗 Connect Wallet
  const connect = async () => {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    const signer = provider.getSigner();
    const addr = await signer.getAddress();
    setAccount(addr);

    const vesting = new ethers.Contract(contractAddress, abi, signer);
    setContract(vesting);
  };

  // ✅ APPROVE TOKENS (FIXED)
  const approve = async () => {
    if (!window.ethereum) return alert("Install MetaMask");

    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      const token = new ethers.Contract(tokenAddress, tokenABI, signer);

      const wei = ethers.utils.parseEther(amount);

      const tx = await token.approve(contractAddress, wei);
      await tx.wait();

      alert("Approved!");
    } catch (err) {
      console.error(err);
      alert("Approval failed");
    }
  };

  // 🎯 Create Vesting
  const create = async () => {
    if (!contract) return alert("Connect wallet");

    try {
      const wei = ethers.utils.parseEther(amount);

      const tx = await contract.createVesting(
        user,
        wei,
        duration
      );

      await tx.wait();
      alert("Vesting Created!");

    } catch (err) {
      console.error(err);
      alert("Error creating vesting");
    }
  };

  // 🎁 Claim Tokens
  const claim = async () => {
    if (!contract) return alert("Connect wallet");

    try {
      const tx = await contract.claim();
      await tx.wait();

      alert("Tokens Claimed!");

    } catch (err) {
      console.error(err);
      alert("Claim failed");
    }
  };

  // 📊 Check Claimable
  const check = async () => {
    if (!contract) return alert("Connect wallet");

    try {
      const res = await contract.claimable(account);
      setClaimable(ethers.utils.formatEther(res));
    } catch (err) {
      console.error(err);
      alert("Error fetching data");
    }
  };

  return (
    <div className="container">

      <h1>🔒 Token Vesting DApp</h1>

      <button onClick={connect}>
        {account ? "Connected" : "Connect Wallet"}
      </button>

      <p>{account}</p>

      {/* Create Vesting */}
      <div className="card">
        <h2>Create Vesting</h2>

        <input
          placeholder="User Address"
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          placeholder="Amount"
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          placeholder="Duration (seconds)"
          onChange={(e) => setDuration(e.target.value)}
        />

        {/* ✅ IMPORTANT FLOW */}
        <button onClick={approve}>1. Approve</button><br/><br/>
        <button onClick={create}>2. Create Vesting</button>
      </div>

      {/* Claim */}
      <div className="card">
        <h2>Claim Tokens</h2>

        <button onClick={claim}>Claim</button>
      </div>

      {/* Check */}
      <div className="card">
        <h2>Check Claimable</h2>

        <button onClick={check}>Check</button>
        <p>{claimable} Tokens</p>
      </div>

    </div>
  );
}

export default App;