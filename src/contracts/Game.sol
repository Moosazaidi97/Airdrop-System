// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Airdrop {

    IERC20 public token;
    address public owner;

    mapping(address => bool) public whitelisted;
    mapping(address => bool) public claimed;

    uint256 public amount = 100 * 1e18; // 100 tokens per user

    constructor(address _token) {
        token = IERC20(_token);
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    // ✅ Add to whitelist
    function addToWhitelist(address user) external onlyOwner {
        whitelisted[user] = true;
    }

    // 🎁 Claim tokens
    function claim() external {
        require(whitelisted[msg.sender], "Not whitelisted");
        require(!claimed[msg.sender], "Already claimed");

        claimed[msg.sender] = true;

        token.transfer(msg.sender, amount);
    }

    // 👀 Check status
    function isEligible(address user) external view returns (bool) {
        return whitelisted[user] && !claimed[user];
    }
}