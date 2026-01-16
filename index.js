'use strict'
const ref = require('pear-ref')
module.exports = function bundle(opts) {
  const ipc = global.Pear?.[global.Pear?.constructor.IPC]
  if (!ipc) throw new Error('pear-bundle is designed for Pear - IPC missing')
  return ref.track(ipc.bundle(opts))
}
