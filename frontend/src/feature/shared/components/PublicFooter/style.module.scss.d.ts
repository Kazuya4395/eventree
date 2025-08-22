export type Styles = {
  bottom: string;
  brand: string;
  brandText: string;
  container: string;
  content: string;
  copyright: string;
  description: string;
  footer: string;
  link: string;
  linkGroup: string;
  linkList: string;
  links: string;
  linkTitle: string;
  scrollbar_hidden: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
