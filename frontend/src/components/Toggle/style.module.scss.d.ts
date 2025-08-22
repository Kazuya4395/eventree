export type Styles = {
  scrollbar_hidden: string;
  "size-lg": string;
  "size-md": string;
  "size-sm": string;
  toggle: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
