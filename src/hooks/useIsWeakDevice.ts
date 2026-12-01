import { useState, useEffect } from 'react';

export function useIsWeakDevice(): boolean {
  const [isWeak, setIsWeak] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check hardware concurrency (CPU cores)
    const concurrency = navigator.hardwareConcurrency || 4;
    const isLowCore = concurrency <= 4;

    // Check device memory (GB) if available
    const nav = navigator as unknown as { deviceMemory?: number; connection?: { saveData?: boolean } };
    const isLowMemory = nav.deviceMemory ? nav.deviceMemory <= 4 : false;

    // Check Data Saver mode
    const isSaveData = Boolean(nav.connection?.saveData);

    // Check screen width and touch capability
    const isMobileScreen = window.innerWidth < 768;
    const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches;

    // Weak device heuristic
    if (isLowCore || isLowMemory || isSaveData || (isMobileScreen && isTouchOnly)) {
      setIsWeak(true);
    }
  }, []);

  return isWeak;
}

