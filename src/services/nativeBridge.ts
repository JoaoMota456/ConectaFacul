import { Capacitor, registerPlugin } from '@capacitor/core';

export interface SocialNativePlugin {
  sharePost(options: { title: string; text: string }): Promise<{ shared: boolean }>;
  showNativeToast(options: { message: string }): Promise<void>;
  getDeviceSummary(): Promise<{ model: string; androidVersion: string; platform: string }>;
}

const SocialNative = registerPlugin<SocialNativePlugin>('SocialNative');

export async function sharePostNative(title: string, text: string): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    const result = await SocialNative.sharePost({ title, text });
    return result.shared;
  }

  if (navigator.share) {
    try {
      await navigator.share({ title, text });
      return true;
    } catch {
      return false;
    }
  }

  await navigator.clipboard?.writeText(`${title}\n\n${text}`);
  return true;
}

export async function showToastNative(message: string): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    await SocialNative.showNativeToast({ message });
  }
}

export async function getDeviceSummaryNative(): Promise<{
  model: string;
  androidVersion: string;
  platform: string;
}> {
  if (Capacitor.isNativePlatform()) {
    return SocialNative.getDeviceSummary();
  }

  return {
    model: 'Navegador Web',
    androidVersion: 'Preview',
    platform: 'web',
  };
}
