const CHAT_REGIONS = /\/\* CHAT-ONLY START \*\/([\s\S]*?)\/\* CHAT-ONLY END \*\//g;

/**
 * Keep only the parts of style.css that style the chat.
 * @param {string} cssText - Full content of style.css.
 * @returns {string}
 */
export function extractChatStyles(cssText) {
    return Array.from(cssText.matchAll(CHAT_REGIONS), match => match[1]).join('\n');
}

/**
 * Whether "Style the chat only" switches off a setting that changes the layout.
 * @param {Object} setting - Setting definition from theme-settings.js.
 * @param {Object} settings - Current extension settings.
 * @returns {boolean}
 */
export function isSkippedInChatOnly(setting, settings) {
    return settings.chatOnly === true && setting.layout === true;
}
