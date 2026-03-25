// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
contract FruityToken is ERC20, Ownable {
constructor() ERC20("Fruity Token", "FRUIT") Ownable(msg.sender) {
_mint(msg.sender, 2000000000 * 10 ** decimals());
}

function mint(address to, uint256 amount) public onlyOwner {
    _mint(to, amount);
}
}
