import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function resolveLastUpdated() {
  const envDate = process.env.VERCEL_GIT_COMMIT_DATE
  if (envDate) return envDate.slice(0, 10)
  try {
    const gitDate = execSync('git log -1 --format=%cs', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) return gitDate
  } catch {
    // Fall back to build date when git metadata is unavailable.
  }
  return new Date().toISOString().slice(0, 10)
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __LAST_UPDATED__: JSON.stringify(resolveLastUpdated()),
  },
})
