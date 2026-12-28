import {loadEnv, type Plugin} from 'vite'
import {defineConfig} from 'vitest/config'
import react from '@vitejs/plugin-react'

function googleAnalyticsPlugin(mode: string): Plugin
{
  const analyticsId = loadEnv(mode, process.cwd(), "VITE_").VITE_GOOGLE_ANALYTICS_ID;
  const analyticsMarkup = mode === "production" && analyticsId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${analyticsId}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', '${analyticsId}');
    </script>`
    : "";

  return {
    name: "docuhyphen-google-analytics",
    transformIndexHtml(html)
    {
      return html.replace("<!--docuhyphen-analytics-->", analyticsMarkup);
    },
  };
}

export default defineConfig(({mode}) => ({
  plugins: [react(), googleAnalyticsPlugin(mode)],
  ssr: {
    noExternal: process.env.VITEST ? undefined : true,
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "browser",
          environment: "jsdom",
          include: ["src/**/*.test.{ts,tsx}"],
          exclude: ["src/**/*.ssr.test.tsx"],
        },
      },
      {
        extends: true,
        test: {
          name: "prerender",
          environment: "node",
          include: ["src/**/*.ssr.test.tsx"],
        },
      },
    ],
  },
  server: {
    proxy: {
      "/no-auth": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
    },
  },
}))
