export type Styles = {
  container: string;
  content: string;
  endNote: string;
  lastUpdated: string;
  list: string;
  paragraph: string;
  scrollbar_hidden: string;
  section: string;
  sectionTitle: string;
  title: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
