# pear-bundle

> Generate a bundle from a Pear application entrypoint

Per [bare-bundle](https://github.com/holepunchto/bare-bundle) bundles.

## Usage

```js
import bundle from 'pear-bundle'
```

```js
const opts = {
  cache = false,
  prebuilds: 'path/to/prebuilds',
  entry: '/boot.js',
  builtins = []
}
const packed = await bundle(opts)

console.log(packed.bundle) // bundle buffer
console.log(packed.prebuilds) // prebuilds Map
```

All options are per [pear-pack](https://github.com/holepunchto/pear-pack) options (except `opts.target`),
and with `opts.cache`.

### `opts.cache`

Set to true to cache the bundle on system disk instead of generating each time.

## License

Apache-2.0
