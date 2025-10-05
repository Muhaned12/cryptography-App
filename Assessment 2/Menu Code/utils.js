// Function to hash input using SHA-256 algorithm
export function hashSHA256(input) {
    const hashedValue = CryptoJS.SHA256(input).toString(CryptoJS.enc.Hex);
    return hashedValue;
}

// Function to hash input using MD5 algorithm
export function hashMD5(input) {
    const hashedValue = CryptoJS.MD5(input).toString(CryptoJS.enc.Hex);
    return hashedValue;
}

// Function to calculate CRC-32 checksum for input
export function hashCRC32(input) {
    let crc = 0xFFFFFFFF;

    // Iterate over each character in the input
    for (let i = 0; i < input.length; i++) {
        let byte = input.charCodeAt(i);

        // Iterate over each bit in the character
        for (let j = 0; j < 8; j++) {
            if ((byte & 1) ^ (crc & 1)) {
                crc = (crc >>> 1) ^ 0xEDB88320;
            } else {
                crc >>>= 1;
            }
            byte >>>= 1;
        }
    }

    // Finalize CRC calculation
    crc ^= 0xFFFFFFFF;
    const hashedValue = crc.toString(16).toUpperCase();
    return hashedValue;
}

// Function to hash a message using Web Crypto API and SHA-256 algorithm
export async function hashMessageWithWebCrypto(message) {
    try {
        const msgUint8 = new TextEncoder().encode(message);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    } catch (error) {
        console.error('Error:', error);
    }
}

// Function to calculate CRC value for input data
export function calculateCRC(inputData) {
    let crc = 0;

    // Iterate over each character in the input data
    for (let i = 0; i < inputData.length; i++) {
        crc ^= inputData.charCodeAt(i);
    }

    // Convert CRC value to hexadecimal string
    const crcValue = crc.toString(16).toUpperCase();
    return crcValue;
}

// Function to calculate CRC value for message or file input
export function calculateCRCForMessageOrFile(input) {
    let crc = 0;

    // Iterate over each character in the input
    for (let i = 0; i < input.length; i++) {
        crc ^= input.charCodeAt(i);
    }

    // Convert CRC value to hexadecimal string
    const crcValue = crc.toString(16).toUpperCase();
    return crcValue;
}
