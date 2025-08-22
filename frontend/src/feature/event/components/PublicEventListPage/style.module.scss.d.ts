export type Styles = {
  cardContent: string;
  cardDetails: string;
  cardFooter: string;
  cardHeader: string;
  categoryBadge: string;
  container: string;
  dateInfo: string;
  detailItem: string;
  emptyState: string;
  eventCard: string;
  eventDescription: string;
  eventGrid: string;
  eventOptions: string;
  eventTitle: string;
  filterControls: string;
  filterSection: string;
  header: string;
  optionTag: string;
  resultCount: string;
  scrollbar_hidden: string;
  searchBox: string;
  selectIcon: string;
  selectWrapper: string;
  titleSection: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
