export type Styles = {
  card: string;
  container: string;
  errorIcon: string;
  loadingSpinner: string;
  message: string;
  scaleIn: string;
  scrollbar_hidden: string;
  spin: string;
  spinner: string;
  successIcon: string;
  title: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
