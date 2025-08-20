import { atomWithReset } from 'jotai/utils';

export type UserAgent = {
  device: 'mobile' | 'tablet' | 'desktop' | null;
};

const initialUserAgent: UserAgent = {
  device: null,
};

export const UserAgentAtom = atomWithReset<UserAgent>(initialUserAgent);
UserAgentAtom.debugLabel = 'UserAgentAtom';
