# 🔒 Token Vesting DApp

A professional Web3 application that allows tokens to be **locked and released gradually over time** using a Solidity smart contract and a React frontend.

---

## 🚀 Features

* 🔗 Connect MetaMask wallet
* 🔒 Lock (vest) tokens
* ⏳ Gradual token release (linear vesting)
* 🎁 Claim unlocked tokens
* 📊 Check claimable balance
* ⚛️ React + Ethers.js integration

---

## 📸 Preview

<p align="center">
  <img src="assets/vesting-ui.png" width="600"/>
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

### 1. Clone Repository

```id="cmd1"
git clone https://github.com/your-username/vesting-dapp.git
cd vesting-dapp
```

---

### 2. Install Dependencies

```id="cmd2"
cd frontend
npm install
```

---

### 3. Install Ethers.js

```id="cmd3"
npm install ethers@5
```

---

### 4. Deploy Smart Contract

* Use Remix or Hardhat
* Deploy `TokenVesting.sol`
* Copy contract address

---

### 5. Configure Frontend

Update in `App.js`:

```javascript id="cfg1"
const contractAddress = "YOUR_VESTING_CONTRACT";
const tokenAddress = "YOUR_TOKEN_ADDRESS";
```

---

### 6. Run the App

```id="cmd4"
npm start
```

---

## 🔗 How It Works

1. User connects wallet via MetaMask
2. Approves tokens for vesting contract
3. Creates vesting schedule
4. Tokens unlock gradually over time
5. User can claim available tokens anytime

---

## ⚠️ Important Notes

* ✅ Must **approve tokens** before creating vesting
* ✅ Contract must hold tokens
* ❗ Works on Ethereum-compatible networks only

---

## 🔁 Usage Flow

1. Connect Wallet
2. Enter:

   * User address
   * Amount
   * Duration
3. Click **Approve**
4. Click **Create Vesting**
5. Check claimable tokens
6. Claim rewards

---

## 🚧 Future Improvements

* ⏳ Cliff period (initial lock)
* 👥 Multiple vesting schedules per user
* 🔐 Admin-only access control
* 📊 Vesting progress charts
* 🌐 Multi-chain support
* 🎨 Improved UI/UX

---

## 🧪 Testing

* Test using Hardhat local network
* Or deploy on testnet (Sepolia)

---

## 📜 License

This project is open-source and free to use.

---

## 👨‍💻 Author

Built as a professional Web3 project to demonstrate token vesting and smart contract + frontend integration 🚀
![output](image-4.png)

![alt text](image-5.png)