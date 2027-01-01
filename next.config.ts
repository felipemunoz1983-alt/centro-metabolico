import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  // Siempre definida: así el compilador descarta del sitio lo que es solo de la vista previa.
  env: { NEXT_PUBLIC_MAMA_PREVIEW: process.env.NEXT_PUBLIC_MAMA_PREVIEW ?? "" },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
