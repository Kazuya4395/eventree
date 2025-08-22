export type Styles = {
  actionButtons: string;
  categoryBadge: string;
  container: string;
  emptyState: string;
  eventCard: string;
  eventDescription: string;
  eventMeta: string;
  eventName: string;
  eventNameCell: string;
  eventTable: string;
  filterControls: string;
  filterSection: string;
  flag: string;
  header: string;
  optionFlags: string;
  scrollbar_hidden: string;
  searchBox: string;
  selectIcon: string;
  selectWrapper: string;
  tableContainer: string;
  tableRow: string;
  titleSection: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
