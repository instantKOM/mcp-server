/**
 * @param {string} baseURL
 * @returns {false | undefined}
 */
exports.getOpenAIStoreOption = function getOpenAIStoreOption(baseURL) {
  return /^https:\/\/(?:[a-z0-9-]+\.)?api\.openai\.com(?::443)?(?:\/|$)/i.test(baseURL)
    ? false
    : undefined;
};
