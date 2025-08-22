export type Styles = {
  authButtons: string;
  container: string;
  header: string;
  logo: string;
  logoText: string;
  nav: string;
  scrollbar_hidden: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
