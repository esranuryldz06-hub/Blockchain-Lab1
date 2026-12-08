
const crypto = require('crypto');
const readline = require('readline');

// Get text from the user
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter text: ', (text) => {

    // Calculate SHA-256 hash
    const hash = crypto
        .createHash('sha256')
        .update(text, 'utf-8')
        .digest('hex');

    console.log('Original Text:', text);
    console.log('SHA-256 Hash:', hash);

    rl.close();
});
