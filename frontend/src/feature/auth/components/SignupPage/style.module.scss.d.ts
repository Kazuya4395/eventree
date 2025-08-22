export type Styles = {
  container: string;
  footer: string;
  header: string;
  instagramButton: string;
  linkText: string;
  loginLink: string;
  scrollbar_hidden: string;
  signupCard: string;
  signupSection: string;
  subtitle: string;
  terms: string;
  termsLink: string;
  termsText: string;
  title: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
