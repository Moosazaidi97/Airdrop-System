import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const contractAddress = "YOUR_GAME_CONTRACT";

const abi = [
  "function submitScore(uint256)",
  "function claim()",
  "function getRewards(address) view returns(uint256)"
];

function App() {
  const [account, setAccount] = useState("");
  const [score, setScore] = useState("");
  const [reward, setReward] = useState("");
  const [contract, setContract] = useState(null);

  // Connect wallet
  const connect = async () => {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    const signer = provider.getSigner();
    const addr = await signer.getAddress();
    setAccount(addr);

    const game = new ethers.Contract(contractAddress, abi, signer);
    setContract(game);
  };

  // Submit score
  const submitScore = async () => {
    const tx = await contract.submitScore(score);
    await tx.wait();

    alert("Score submitted!");
  };

  // Claim rewards
  const claim = async () => {
    const tx = await contract.claim();
    await tx.wait();

    alert("Rewards claimed!");
  };

  // Check rewards
  const checkRewards = async () => {
    const r = await contract.getRewards(account);
    setReward(ethers.utils.formatEther(r));
  };

  return (
    <div className="container">

      <h1>🎮 Play to Earn Game</h1>

      <button onClick={connect}>
        {account ? "Connected" : "Connect Wallet"}
      </button>

      <p>{account}</p>

      <div className="card">
        <h2>Submit Score</h2>

        <input
          placeholder="Enter score"
          onChange={(e) => setScore(e.target.value)}
        />

        <button onClick={submitScore}>Submit</button>
      </div>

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