'use client';
import { Provider } from 'jotai';
import { useHydrateAtoms } from 'jotai/utils';
import dynamic from 'next/dynamic';
import type { LegacyReactFC } from '@/types/react';
import { UserAgentAtom } from '@/atoms/user-agent.atom';
import { buildDetectDeviceType } from '@/libs/user-agent';

export const DevTools = dynamic(
  () => import('jotai-devtools').then((mod) => mod.DevTools),
  { ssr: false },
);

export const JotaiProvider: LegacyReactFC = ({ children }) => (
  <Provider>
    {children}
    <DevTools position="top-right" />
  </Provider>
);

type HydrateAtomsProps = {
  userAgent: string;
};

export const HydrateAtoms: React.FC<HydrateAtomsProps> = ({ userAgent }) => {
  const device = buildDetectDeviceType(userAgent);
  useHydrateAtoms([[UserAgentAtom, { device }]]);
  return null;
};
