// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/utils/math/Math.sol";
contract FruityPair is ERC20 {
using Math for uint256;

address public token0;
address public token1;

uint112 private reserve0;
uint112 private reserve1;
uint32 private blockTimestampLast;
uint256 public price0CumulativeLast;
uint256 public price1CumulativeLast;
uint256 public kLast;

uint256 private constant MINIMUM_LIQUIDITY = 10**3;

constructor() ERC20("Fruity LPs", "FRUIT-LP") {}

function initialize(address _token0, address _token1) external {
    require(token0 == address(0) && token1 == address(0), "Already initialized");
    require(_token0 != address(0) && _token1 != address(0), "Zero token");
    require(_token0 != _token1, "Identical tokens");
    token0 = _token0;
    token1 = _token1;
    reserve0 = 0;
    reserve1 = 0;
    blockTimestampLast = uint32(block.timestamp % 2**32);
}

function getReserves() external view returns (uint112, uint112, uint32) {
    return (reserve0, reserve1, blockTimestampLast);
}

function sync() external {
    _update(IERC20(token0).balanceOf(address(this)), IERC20(token1).balanceOf(address(this)), block.timestamp);
}

function sync(uint256 _reserve0, uint256 _reserve1) external {
    reserve0 = uint112(_reserve0);
    reserve1 = uint112(_reserve1);
    blockTimestampLast = uint32(block.timestamp % 2**32);
}

function _update(uint256 balance0, uint256 balance1, uint256 _timestamp) internal {
    require(balance0 <= type(uint112).max && balance1 <= type(uint112).max, "Overflow");
    uint32 timeElapsed = uint32(_timestamp % 2**32) - blockTimestampLast;
    if (timeElapsed > 0 && reserve0 > 0 && reserve1 > 0) {
        price0CumulativeLast += uint256(reserve1) / uint256(reserve0) * timeElapsed;
        price1CumulativeLast += uint256(reserve0) / uint256(reserve1) * timeElapsed;
    }

    reserve0 = uint112(balance0);
    reserve1 = uint112(balance1);
    blockTimestampLast = uint32(_timestamp % 2**32);
    kLast = uint256(reserve0) * uint256(reserve1);
}

function mint(address to) external returns (uint256 liquidity) {
    uint256 balance0 = IERC20(token0).balanceOf(address(this));
    uint256 balance1 = IERC20(token1).balanceOf(address(this));
    uint256 amount0 = balance0 - reserve0;
    uint256 amount1 = balance1 - reserve1;

    require(amount0 > 0 && amount1 > 0, "Insufficient liquidity provided");

    uint256 _totalSupply = totalSupply();
    if (_totalSupply == 0) {
        liquidity = Math.sqrt(amount0 * amount1) - MINIMUM_LIQUIDITY;
        _mint(address(0x000000000000000000000000000000000000dEaD), MINIMUM_LIQUIDITY);
    } else {
        liquidity = Math.min((amount0 * _totalSupply) / reserve0, (amount1 * _totalSupply) / reserve1);
    }

    require(liquidity > 0, "Insufficient liquidity minted");
    _mint(to, liquidity);
    _update(balance0, balance1, block.timestamp);

    return liquidity;
}

function burn(address to) external returns (uint256 amount0, uint256 amount1) {
    uint256 liquidity = balanceOf(address(this));
    require(liquidity > 0, "No LP to burn");

    uint256 _totalSupply = totalSupply();
    amount0 = (liquidity * reserve0) / _totalSupply;
    amount1 = (liquidity * reserve1) / _totalSupply;

    require(amount0 > 0 && amount1 > 0, "Insufficient liquidity burned");

    _burn(address(this), liquidity);
    IERC20(token0).transfer(to, amount0);
    IERC20(token1).transfer(to, amount1);

    uint256 balance0 = IERC20(token0).balanceOf(address(this));
    uint256 balance1 = IERC20(token1).balanceOf(address(this));
    _update(balance0, balance1, block.timestamp);

    return (amount0, amount1);
}

function swap(uint256 amount0Out, uint256 amount1Out, address to, bytes calldata data) external {
    require(amount0Out > 0 || amount1Out > 0, "Insufficient output amount");
    require(amount0Out < reserve0 && amount1Out < reserve1, "Insufficient liquidity");
    require(to != token0 && to != token1, "Invalid receiver");

    if (amount0Out > 0) IERC20(token0).transfer(to, amount0Out);
    if (amount1Out > 0) IERC20(token1).transfer(to, amount1Out);

    uint256 balance0 = IERC20(token0).balanceOf(address(this));
    uint256 balance1 = IERC20(token1).balanceOf(address(this));

    uint256 amount0In = balance0 > reserve0 - amount0Out ? balance0 - (reserve0 - amount0Out) : 0;
    uint256 amount1In = balance1 > reserve1 - amount1Out ? balance1 - (reserve1 - amount1Out) : 0;
    require(amount0In > 0 || amount1In > 0, "Insufficient input amount");

    uint256 balance0Adjusted = (balance0 * 1000) - (amount0In * 3);
    uint256 balance1Adjusted = (balance1 * 1000) - (amount1In * 3);

    require(balance0Adjusted * balance1Adjusted >= uint256(reserve0) * uint256(reserve1) * 1000 * 1000, "K");

    _update(balance0, balance1, block.timestamp);

    if (data.length > 0) {
        // callback not implemented for this simplified pair
        revert("flash swaps not supported");
    }
}
}
