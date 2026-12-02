import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.faculdade.redesocial',
  appName: 'ConectaFacul',
  webDir: 'dist',
  android: {
    allowMixedContent: true
  }
};

export default config;
