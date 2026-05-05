# 💰 Staking DApp (Smart Contract + React Integration)

A full Web3 decentralized application (DApp) that allows users to stake tokens, earn rewards, and claim them using a React frontend integrated with a Solidity smart contract.

---

## 🚀 Features

* 🔗 Connect MetaMask wallet
* 💰 Stake ERC20 tokens
* 🎁 Earn rewards over time
* 📊 Check pending rewards
* 💸 Claim rewards
* ⚛️ React + Ethers.js frontend
* 🔐 Smart contract powered backend

---

## 📸 Preview

<p align="center">
  <img src="assets/staking-ui.png" width="600"/>
</p>

---

## 🛠 Tech Stack

* **Frontend:** React.js
* **Blockchain Interaction:** Ethers.js
* **Smart Contracts:** Solidity
* **Libraries:** OpenZeppelin

---



---

## ▶️ Getting Started

### 1. Clone the repository

```id="6b3z6t"
git clone https://github.com/your-username/staking-dapp.git
cd staking-dapp
```

---

### 2. Install frontend dependencies

```id="m5l7p2"
cd frontend
npm install
```

---

### 3. Install Ethers.js

```id="5g7x9n"
npm install ethers@5
```

---

### 4. Deploy Smart Contract

* Use Remix or Hardhat
* Deploy `Staking.sol`
* Copy the contract address

---

### 5. Configure Frontend

Open `App.js` and update:

```javascript id="t4c2y1"
const contractAddress = "YOUR_CONTRACT_ADDRESS";
```

If using ERC20 token:

```javascript id="b8d9k3"
const tokenAddress = "YOUR_TOKEN_ADDRESS";
```

---

### 6. Run the App

```id="c3m9v8"
npm start
```

---

## 🔗 How It Works

1. User connects wallet via MetaMask
2. React app uses Ethers.js to interact with contract
3. User can:

   * Stake tokens
   * View rewards
   * Claim rewards
4. Smart contract handles reward calculations

---

## ⚠️ Important Notes

* You must **approve tokens** before staking
* Contract must hold enough tokens for rewards
* Works on Ethereum-compatible networks

---

## 🚧 Future Improvements

* 🪙 Display real token balances
* 📊 APY & earnings dashboard
* 🔒 Lock staking (fixed periods)
* 💰 Auto-compounding rewards
* 🌐 Multi-chain support
* 📜 Transaction history

---

## 🧪 Testing

* Test on local network (Hardhat)
* Or use testnets like Sepolia

---

## 📜 License

This project is open-source and free to use.

---

## 👨‍💻 Author

Built as a complete Web3 learning project to understand smart contract + frontend integration 🚀


---

## 👨‍💻 Author

Built for learning and building real Web3 applications 🚀

![outpput](image-2.png)