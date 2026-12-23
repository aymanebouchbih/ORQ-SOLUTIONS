import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @returns {import('next').NextConfig} */
export default function config(phase) {
  return {

    ...(phase === PHASE_DEVELOPMENT_SERVER ? { distDir: '.next-dev' } : { output: 'export' }),
    images: { unoptimized: true },
  };
}

