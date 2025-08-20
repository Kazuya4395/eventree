export const buildDetectDeviceType = (ua: string): 'mobile' | 'desktop' | 'tablet' => {
  if (/iPhone|iPod|Android.+Mobile/i.test(ua)) {
    return 'mobile';
  } else if (/iPad|Android/i.test(ua)) {
    return 'tablet';
  } else {
    return 'desktop';
  }
};
