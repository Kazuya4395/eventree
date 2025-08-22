export type Styles = {
  disabled: string;
  focus: string;
  scrollbar_hidden: string;
  select: string;
  "size-lg": string;
  "size-md": string;
  "size-sm": string;
  "status-error": string;
  "status-warning": string;
  wide: string;
  wrapper: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
