const { customAlphabet } = require("nanoid");

const alphabet =
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

const generateCode = customAlphabet(alphabet, 8);

module.exports = generateCode;
