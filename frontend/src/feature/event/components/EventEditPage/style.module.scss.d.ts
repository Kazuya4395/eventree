export type Styles = {
  container: string;
  content: string;
  description: string;
  header: string;
  scrollbar_hidden: string;
  title: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
