import type { PropsWithChildren } from 'react';
import type React from 'react';

export type LegacyReactFC<P = {}> = React.FC<PropsWithChildren<P>>;
