# rsbuild-plugin-yalc-watch

Rsbuild plugin that runs `yalc push` on compile when running in watch mode.

Based on [this webpack plugin](https://github.com/qiudaoermu/YalcPushWatchPlugin).

## Usage

Install:

```bash
npm add rsbuild-plugin-yalc-watch -D
```

Add the plugin to your `rsbuild.config.ts` or `rslib.config.ts`:

```js
// rsbuild.config.ts
import { pluginYalcWatch } from "rsbuild-plugin-yalc-watch";

export default {
  plugins: [pluginYalcWatch()],
};
```