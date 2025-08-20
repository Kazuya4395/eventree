export type Styles = {
  _button: string;
  _inner: string;
  _text: string;
  error: string;
  full_section: string;
  not_found: string;
  scrollbar_hidden: string;
  section: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
