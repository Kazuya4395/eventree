export type Styles = {
  layout: string;
  main: string;
  scrollbar_hidden: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
