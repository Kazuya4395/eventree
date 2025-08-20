import type { ElementType, ComponentProps } from 'react';

export type HtmlProps<T extends ElementType> = ComponentProps<T>;
export type HtmlComponent<T extends ElementType> = React.FC<HtmlProps<T>>;
