export type Styles = {
  container: string;
  footer: string;
  header: string;
  instagramButton: string;
  linkText: string;
  loginCard: string;
  loginSection: string;
  scrollbar_hidden: string;
  signupLink: string;
  subtitle: string;
  title: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
