
const CONFIG = {

    // How long to keep the model loaded in memory after the last request (e.g. -1 for never, '30m' for 30 minutes, '1h' for 1 hour)
    keepAlive: '10m',

    // How many tokens the agent can use before "dying". Set to -1 to disable.
    tokensLifespan: 10000000,

    // The LLM to use from Ollama
    model: 'qwen4:35b-a3b',

    // The maximum amount of input tokens to hold
    inputTokens: 16384,

    // The maximum amount of output tokens to generate
    outputTokens: 16384,

    // The average number of characters per token (do not change)
    charsPerToken: 3
};


module.exports = CONFIG;