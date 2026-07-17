import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.icant.store",
  appName: "ICANT",
  webDir: "public",
  server: process.env.CAPACITOR_SERVER_URL
    ? {
        url: process.env.CAPACITOR_SERVER_URL,
        cleartext: false,
        androidScheme: "https"
      }
    : undefined,
  android: {
    allowMixedContent: false
  }
};

export default config;
