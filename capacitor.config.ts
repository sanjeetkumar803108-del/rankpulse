import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rankpulse.app',
  appName: 'RankPulse',
  webDir: 'dist',
  // WARNING: NEVER change androidScheme or hostname — changing WebView origin wipes localStorage on app update!
  server: {
    androidScheme: 'https',
    hostname: 'localhost',
  },
};

export default config;
