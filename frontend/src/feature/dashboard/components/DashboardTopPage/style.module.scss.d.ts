export type Styles = {
  card: string;
  cardTitle: string;
  cardValue: string;
  container: string;
  description: string;
  header: string;
  overviewGrid: string;
  quickAccessButton: string;
  quickAccessCard: string;
  quickAccessGrid: string;
  quickAccessIcon: string;
  quickAccessTitle: string;
  scrollbar_hidden: string;
  section: string;
  sectionTitle: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
