const { TestEnvironment } = require('jest-environment-jsdom')

class BrowserEnvironment extends TestEnvironment {
  constructor(config, context) {
    super(config, context)

    // jsdom no incluye las APIs web de Node que necesita MSW.
    for (const name of [
      'fetch', 'Headers', 'Request', 'Response', 'TextDecoder', 'TextEncoder',
      'ReadableStream', 'WritableStream', 'TransformStream', 'BroadcastChannel',
      'FormData', 'Blob', 'File',
    ]) {
      this.global[name] = globalThis[name]
    }

    this.global.scrollTo = () => {}
  }

  exportConditions() {
    return ['node', 'node-addons']
  }
}

module.exports = BrowserEnvironment
