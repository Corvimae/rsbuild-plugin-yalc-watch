// based on https://github.com/qiudaoermu/YalcPushWatchPlugin/blob/master/index.js

import { exec } from 'node:child_process';

import type { RsbuildPlugin } from '@rsbuild/core';

export const pluginYalcWatch = (): RsbuildPlugin => ({
  name: 'yalc-watch',

  setup(api) {
    api.onAfterBuild(({ isWatch }) => {
      if (!isWatch) return;

      exec('yalc push', (err, stdout) => {
        if (err) console.error('[yalc-watch] Error on yalc push:', err);

        console.info(`[yalc-watch] ${stdout}`);
      });
    });
  },
});
