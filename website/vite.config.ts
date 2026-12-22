import {defineConfig, loadEnv, type Plugin} from 'vite'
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
    noExternal: true,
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
