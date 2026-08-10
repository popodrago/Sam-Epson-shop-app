import { Capacitor } from '@capacitor/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';

export const isNative = (): boolean => {
  return Capacitor.isNativePlatform();
};

export async function takeNativePhoto(): Promise<string | null> {
  if (!isNative()) {
    return null;
  }
  try {
    const photo = await Camera.getPhoto({
      quality: 85,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Prompt,
    });
    return photo.dataUrl || null;
  } catch (err) {
    console.warn('Native camera user cancelled or error:', err);
    return null;
  }
}

export async function getCurrentLocation(): Promise<{ lat: number; lng: number } | null> {
  try {
    if (isNative()) {
      const position = await Geolocation.getCurrentPosition();
      return {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };
    } else if (navigator.geolocation) {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
          () => resolve(null),
          { timeout: 5000 }
        );
      });
    }
  } catch (e) {
    console.warn('Location query error:', e);
  }
  return null;
}
