import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.capacitor.background',
  appName: 'BackgroundRunnerFetchPost',
  webDir: 'www',
  plugins: {
    BackgroundRunner: {
      label: 'com.capacitor.background.check',
      src: 'runners/runner.js',
      event: 'myCustomEvent',
      repeat: true,
      interval: 15,
      autoStart: true
    }
    }
};

export default config;
