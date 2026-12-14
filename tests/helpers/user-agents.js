'use strict';

/* global navigator */

const nativeUserAgent = navigator.userAgent;

export const userAgents = require('./user-agents.json');

/**
 * Overrides navigator.userAgent. Chrome does not allow replacing window.navigator.
 * @param {string} userAgent
 * @returns {void}
 */
export function setUserAgent(userAgent) {
  Object.defineProperty(navigator, 'userAgent', {
    configurable: true,
    get: function() {
      return userAgent;
    }
  });
}

/**
 * Restores the native user agent string
 * @returns {void}
 */
export function restoreNavigator() {
  setUserAgent(nativeUserAgent);
}

/**
 * Callback for user agent iteration
 * @callback UserAgentCallback
 * @param {string} browser
 * @param {string} platform
 * @param {string} userAgent
 */

/**
 * Iterates over each user agent string passing values to the given callback
 * @param {UserAgentCallback} callback
 * @returns {void}
 */
export function forEachUserAgent(callback) {
  for (let browser in userAgents) {
    let platforms = userAgents[browser];

    for (let platform in platforms) {
      let userAgent = platforms[platform];

      callback(browser, platform, userAgent);
    }
  }
}
