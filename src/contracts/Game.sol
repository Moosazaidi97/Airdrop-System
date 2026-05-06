// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract PlayToEarn {

    IERC20 public rewardToken;

    mapping(address => uint256) public highScore;
    mapping(address => uint256) public rewards;

    uint256 public rewardRate = 1e18; // 1 token per score point

    constructor(address _token) {
        rewardToken = IERC20(_token);
    }

    // 🎮 Submit score
    function submitScore(uint256 score) external {
        require(score > 0, "Invalid score");

        // Update high score
        if (score > highScore[msg.sender]) {
            uint256 difference = score - highScore[msg.sender];
            rewards[msg.sender] += difference * rewardRate;

            highScore[msg.sender] = score;
        }
    }

    // 🎁 Claim rewards
    function claim() external {
        uint256 amount = rewards[msg.sender];
        require(amount > 0, "No rewards");

        rewards[msg.sender] = 0;
        rewardToken.transfer(msg.sender, amount);
    }

    // 📊 View rewards
    function getRewards(address user) external view returns (uint256) {
        return rewards[user];
    }
}