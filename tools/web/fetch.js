
const CONFIG = require("../../config.js");


async function safeFetch(pTargetUrl, pOptions) {
    const url = new URL(pTargetUrl);

    // Block local files or custom protocols
    if (url.protocol !== 'https:') {
        throw new Error('invalid protocol strictly enforces https:');
    }

    const response = await fetch(url.toString(), pOptions);

    const headers = {};
    for (const [key, value] of response.headers.entries()) {
        headers[key] = value;
    }

    let text = await response.text();

    const maxTokens = CONFIG.inputTokens * 0.2;
    const maxLength = maxTokens * CONFIG.charsPerToken;
    if (text.length > maxLength) {
        text = text.slice(0, maxLength) + " [...]";
    }

    return {
        status: response.status,
        statusText: response.statusText,
        headers: headers,
        body: text
    };
}



module.exports = {
    safeFetch
};