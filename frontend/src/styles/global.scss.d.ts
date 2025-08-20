export type Styles = {
  "cm-header-1": string;
  "cm-header-2": string;
  "cm-header-3": string;
  "cm-header-4": string;
  "cm-header-5": string;
  "cm-header-6": string;
  EasyMDEContainer: string;
  scrollbar_hidden: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
