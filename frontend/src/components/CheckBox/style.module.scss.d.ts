export type Styles = {
  checkbox: string;
  content: string;
  disabled: string;
  label: string;
  scrollbar_hidden: string;
  "size-lg": string;
  "size-md": string;
  "size-sm": string;
  "size-xs": string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
