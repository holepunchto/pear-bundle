'use strict'
global.Pear = {}
const test = require('brittle')
const bundle = require('..')

test('throws if not Pear', (t) => {
  t.exception(() => bundle({}))
})
