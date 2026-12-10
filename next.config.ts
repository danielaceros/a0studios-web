import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://api.fitnesslaunch.es https://api.daniaceros.com https://link.msgsndr.com https://www.googletagmanager.com https://connect.facebook.net https://www.clarity.ms https://scripts.clarity.ms https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: blob:; media-src 'self' https: blob:; connect-src 'self' https:; frame-src https://www.youtube-nocookie.com https://api.fitnesslaunch.es https://api.daniaceros.com https://link.msgsndr.com; worker-src 'self' blob:;",
  },
];

const nextConfig: NextConfig = {
  experimental: {
    // app/global-not-found.tsx: 404 con el documento completo ahora que el layout raíz vive en app/[lang].
    globalNotFound: true,
  },
  // Firebase Storage retirado para siempre (9-sep-2026): los vídeos de
  // portfolio ahora usan Vercel Blob (store dedicado de este proyecto) con
  // fallback local .webm. No queda ningún remotePattern de imágenes que
  // dependa de firebasestorage.googleapis.com.
  // /podcast: sublanding del servicio «C(R)EO para empresas» (HTML estático en public/podcast, generado desde CEO_O_ESO_CREO/landing/src/build.py).
  async rewrites() {
    return { beforeFiles: [{ source: "/podcast", destination: "/podcast/index.html" }, { source: "/enero", destination: "/enero/index.html" }] };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/optimized/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/video/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
