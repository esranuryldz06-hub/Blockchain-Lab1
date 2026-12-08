
const bs58 = require('bs58');

// Text to encode
const textToEncode = "FERIT";

// Encode text using Base58
const encodedText = bs58.encode(Buffer.from(textToEncode, 'utf-8'));

console.log("Original Text:", textToEncode);
console.log("Base58 Encoded:", encodedText);

// Decode Base58 back to original text
const decodedText = Buffer.from(bs58.decode(encodedText)).toString('utf-8');

console.log("Decoded Text:", decodedText);

// Verify the result
console.log("Encoding and decoding successful:", textToEncode === decodedText);
