'use strict';

const puppeteer = require('puppeteer');

process.env.CHROME_BIN = puppeteer.executablePath();

module.exports = function(config) {
  config.set({
    frameworks: [
      'browserify',
      'mocha'
    ],
    browsers: [
      'ChromeHeadlessNoSandbox'
    ],
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: [
          '--no-sandbox',
          '--disable-gpu',
          '--disable-dev-shm-usage'
        ]
      }
    },
    browserify: {
      debug: true,
      watch: true,
    },
    preprocessors: {
      'tests/**/*.js': [
        'browserify'
      ]
    },
    files: [
      'tests/*-spec.js'
    ],
    reporters: [
      'spec'
    ],
    singleRun: true
  });
};
