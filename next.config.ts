import type { NextConfig } from "next"

const security = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
}

const nextConfig: NextConfig = {
  headers: async () => [{ source: "/:path*", headers: Object.entries(security).map(([key, value]) => ({ key, value })) }],
}

export default nextConfig
