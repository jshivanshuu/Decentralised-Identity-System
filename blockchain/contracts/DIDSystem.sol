// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DIDSystem {

    struct Credential {
        string ipfsHash;
        address issuer;
        bool verified;
    }

    mapping(address => Credential[]) public credentials;

    function addCredential(string memory _ipfsHash) public {
        credentials[msg.sender].push(Credential(_ipfsHash, address(0), false));
    }

    function verifyCredential(address user, uint index) public {
        credentials[user][index].issuer = msg.sender;
        credentials[user][index].verified = true;
    }

    function getCredentials(address user) public view returns (Credential[] memory) {
        return credentials[user];
    }
}
