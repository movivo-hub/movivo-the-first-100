import { loadEnvConfig } from "@next/env";
import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";
loadEnvConfig(
  `${process.cwd()}/secrets/${isProduction ? "producao" : "desenvolvimento"}`,
  !isProduction,
  console,
  true,
);

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
