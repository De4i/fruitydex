// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./FruityToken.sol";
contract FruityMasterChef is Ownable {
struct UserInfo {
uint256 amount;
uint256 rewardDebt;
}

struct PoolInfo {
    IERC20 lpToken;
    uint256 allocPoint;
    uint256 lastRewardBlock;
    uint256 accFruitPerShare;
}

FruityToken public fruit;
uint256 public fruitPerBlock = 10 * 10**18;

PoolInfo[] public poolInfo;
mapping(uint256 => mapping(address => UserInfo)) public userInfo;
uint256 public totalAllocPoint = 0;

event PoolAdded(uint256 indexed pid, address lpToken, uint256 allocPoint);
event Deposit(address indexed user, uint256 indexed pid, uint256 amount);
event Withdraw(address indexed user, uint256 indexed pid, uint256 amount);
event Harvest(address indexed user, uint256 indexed pid, uint256 amount);

constructor(FruityToken _fruit) Ownable(msg.sender) {
    fruit = _fruit;
}

function add(uint256 _allocPoint, IERC20 _lpToken) external onlyOwner {
    totalAllocPoint += _allocPoint;
    poolInfo.push(PoolInfo({
        lpToken: _lpToken,
        allocPoint: _allocPoint,
        lastRewardBlock: block.number,
        accFruitPerShare: 0
    }));
    emit PoolAdded(poolInfo.length - 1, address(_lpToken), _allocPoint);
}

function pendingFruit(uint256 _pid, address _user) public view returns (uint256) {
    PoolInfo storage pool = poolInfo[_pid];
    UserInfo storage user = userInfo[_pid][_user];
    uint256 accFruitPerShare = pool.accFruitPerShare;
    uint256 lpSupply = pool.lpToken.balanceOf(address(this));
    if (block.number > pool.lastRewardBlock && lpSupply != 0 && totalAllocPoint != 0) {
        uint256 blocks = block.number - pool.lastRewardBlock;
        uint256 fruitReward = (blocks * fruitPerBlock * pool.allocPoint) / totalAllocPoint;
        accFruitPerShare += (fruitReward * 1e12) / lpSupply;
    }
    return (user.amount * accFruitPerShare) / 1e12 - user.rewardDebt;
}

function updatePool(uint256 _pid) public {
    PoolInfo storage pool = poolInfo[_pid];
    if (block.number <= pool.lastRewardBlock) return;
    uint256 lpSupply = pool.lpToken.balanceOf(address(this));
    if (lpSupply == 0 || totalAllocPoint == 0) {
        pool.lastRewardBlock = block.number;
        return;
    }

    uint256 blocks = block.number - pool.lastRewardBlock;
    uint256 fruitReward = (blocks * fruitPerBlock * pool.allocPoint) / totalAllocPoint;

    fruit.mint(address(this), fruitReward);
    pool.accFruitPerShare += (fruitReward * 1e12) / lpSupply;
    pool.lastRewardBlock = block.number;
}

function deposit(uint256 _pid, uint256 _amount) public {
    PoolInfo storage pool = poolInfo[_pid];
    UserInfo storage user = userInfo[_pid][msg.sender];

    updatePool(_pid);

    if (user.amount > 0) {
        uint256 pending = (user.amount * pool.accFruitPerShare) / 1e12 - user.rewardDebt;
        if (pending > 0) {
            fruit.transfer(msg.sender, pending);
            emit Harvest(msg.sender, _pid, pending);
        }
    }

    if (_amount > 0) {
        pool.lpToken.transferFrom(msg.sender, address(this), _amount);
        user.amount += _amount;
    }

    user.rewardDebt = (user.amount * pool.accFruitPerShare) / 1e12;
    emit Deposit(msg.sender, _pid, _amount);
}

function withdraw(uint256 _pid, uint256 _amount) public {
    PoolInfo storage pool = poolInfo[_pid];
    UserInfo storage user = userInfo[_pid][msg.sender];
    require(user.amount >= _amount, "Withdraw: not enough");

    updatePool(_pid);

    uint256 pending = (user.amount * pool.accFruitPerShare) / 1e12 - user.rewardDebt;
    if (pending > 0) {
        fruit.transfer(msg.sender, pending);
        emit Harvest(msg.sender, _pid, pending);
    }

    if (_amount > 0) {
        user.amount -= _amount;
        pool.lpToken.transfer(msg.sender, _amount);
    }

    user.rewardDebt = (user.amount * pool.accFruitPerShare) / 1e12;
    emit Withdraw(msg.sender, _pid, _amount);
}

function emergencyWithdraw(uint256 _pid) external {
    PoolInfo storage pool = poolInfo[_pid];
    UserInfo storage user = userInfo[_pid][msg.sender];
    uint256 amount = user.amount;
    require(amount > 0, "No funds");
    user.amount = 0;
    user.rewardDebt = 0;
    pool.lpToken.transfer(msg.sender, amount);
    emit Withdraw(msg.sender, _pid, amount);
}
}
