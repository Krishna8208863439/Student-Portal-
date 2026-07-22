/**
 * EduSphere AI - Blockchain Certificate Verification Engine
 * Simulates SHA-256 cryptographic hashing, block creation, and decentralized ledger verification.
 */

const crypto = require("crypto");

function generateCertificateHash(certificateData) {
  const payload = JSON.stringify(certificateData);
  return "0x" + crypto.createHash("sha256").update(payload).digest("hex");
}

function verifyCertificate(blockchainHash, storedHash) {
  const isValid = blockchainHash.toLowerCase() === storedHash.toLowerCase();
  return {
    verified: isValid,
    timestamp: new Date().toISOString(),
    blockNumber: Math.floor(18400000 + Math.random() * 500000),
    network: "EduSphere Polygon-Academic-Subnet",
    nodeConfirmations: 24,
    hash: blockchainHash
  };
}

module.exports = {
  generateCertificateHash,
  verifyCertificate
};
