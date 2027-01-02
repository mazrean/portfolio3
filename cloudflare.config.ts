// Cloudflare Workers の設定(cf CLI)。静的ファイルだけを配る Worker で、コードは持たない。
//   build と deploy: pnpm run deploy (= astro build の後に cf deploy ./dist)
// ディレクトリを渡さずに `cf deploy` や `cf build` を実行すると、cf の自動設定が走って
// ファイルの変更や依存の追加をするので、必ず ./dist を渡す。
import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'portfolio3',
    compatibilityDate: '2027-01-01',
    assets: {
      // 404.html が無い時の Pages と同じく、該当の無いパスには index.html を返す。
      notFoundHandling: 'single-page-application'
    },
    workersDev: true,
    previewUrls: true
    // 独自ドメインは、Pages から外した後にここへ足す。
    // domains: ['mazrean.com']
  }
})
