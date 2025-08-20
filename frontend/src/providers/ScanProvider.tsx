'use client';
import type React from 'react';

export const ScanProvider: React.FC = () => {
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    import('react-scan').then(({ scan }) => {
      scan({ enabled: true, log: true });
    });
  }
  return null;
};
