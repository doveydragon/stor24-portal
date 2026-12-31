const { execSync } = require('node:child_process')
execSync("node scripts/generate-pwa-service-worker.mjs && next build --webpack", {
  stdio: 'inherit', env: { ...process.env, BLA_RELEASE: '1' }
})
