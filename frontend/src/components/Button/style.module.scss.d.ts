export type Styles = {
  button: string;
  contents: string;
  dotted: string;
  "palette-alert": string;
  "palette-base100": string;
  "palette-base200": string;
  "palette-base300": string;
  "palette-base400": string;
  "palette-base500": string;
  "palette-base600": string;
  "palette-black100": string;
  "palette-black200": string;
  "palette-caution": string;
  "palette-facebook": string;
  "palette-primary100": string;
  "palette-primary200": string;
  "palette-primary300": string;
  "palette-primary400": string;
  "palette-twitter-x": string;
  "palette-white100": string;
  prefix: string;
  rounded: string;
  scrollbar_hidden: string;
  "size-lg": string;
  "size-md": string;
  "size-sm": string;
  "size-xl": string;
  "size-xs": string;
  skeleton: string;
  suffix: string;
  wide: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
