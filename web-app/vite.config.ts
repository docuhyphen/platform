import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const reactCompilerRuntimeModule = /[\\/]node_modules[\\/]react-compiler-runtime[\\/]/

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      onLog(level, log, defaultHandler) {
        if (log.code === 'MODULE_LEVEL_DIRECTIVE' && reactCompilerRuntimeModule.test(log.id ?? '')) {
          return
        }
        defaultHandler(level, log)
      },
    },
  },
})
