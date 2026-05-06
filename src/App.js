import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const contractAddress = "YOUR_AIRDROP_CONTRACT";

const abi = [
  "function claim()",
  "function isEligible(address) view returns(bool)",
  "function addToWhitelist(address)"
];

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [status, setStatus] = useState("");
  const [user, setUser] = useState("");

  // 🔗 Connect wallet
  const connect = async () => {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    const signer = provider.getSigner();
    const addr = await signer.getAddress();
    setAccount(addr);

    const airdrop = new ethers.Contract(contractAddress, abi, signer);
    setContract(airdrop);
  };

  //  Claim tokens
  const claim = async () => {
    try {
      const tx = await contract.claim();
      await tx.wait();

      alert("Airdrop claimed!");
    } catch (err) {
      console.error(err);
      alert("Claim failed");
    }
  };

  // 📊 Check eligibility
  const check = async () => {
    const eligible = await contract.isEligible(account);
    setStatus(eligible ? "✅ Eligible" : "❌ Not Eligible / Already Claimed");
  };

  // 👑 Admin: Add whitelist
  const add = async () => {
    try {
      const tx = await contract.addToWhitelist(user);
      await tx.wait();

      alert("User added to whitelist");
    } catch (err) {
      console.error(err);
      alert("Only owner can add");
    }
  };

  return (
    <div className="container">

      <h1> Airdrop DApp</h1>

      <button onClick={connect}>
        {account ? "Connected" : "Connect Wallet"}
      </button>

      <p>{account}</p>

      {/* Check */}
      <div className="card">
        <h2>Check Eligibility</h2>
        <button onClick={check}>Check</button>
        <p>{status}</p>
      </div>

      {/* Claim */}
      <div className="card">
        <h2>Claim Airdrop</h2>
        <button onClick={claim}>Claim</button>
      </div>

      {/* Admin */}
      <div className="card">
        <h2>Admin Panel</h2>

        <input
          placeholder="User Address"
          onChange={(e) => setUser(e.target.value)}
        />

        <button onClick={add}>Add to Whitelist</button>
      </div>

    </div>
  );
}

export default App;