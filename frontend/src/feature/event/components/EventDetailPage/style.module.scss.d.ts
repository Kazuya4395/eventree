export type Styles = {
  additionalInfo: string;
  category: string;
  categoryAndDate: string;
  container: string;
  content: string;
  description: string;
  header: string;
  infoGrid: string;
  infoItem: string;
  infoTag: string;
  organizer: string;
  scrollbar_hidden: string;
  section: string;
  sectionTitle: string;
  thumbnail: string;
  thumbnailContainer: string;
  title: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
