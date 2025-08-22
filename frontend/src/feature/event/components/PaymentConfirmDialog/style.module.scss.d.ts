export type Styles = {
  actions: string;
  closeButton: string;
  content: string;
  dialog: string;
  eventDetails: string;
  eventInfo: string;
  eventName: string;
  freeEvent: string;
  freeMessage: string;
  header: string;
  itemDescription: string;
  itemInfo: string;
  overlay: string;
  paymentDescription: string;
  paymentItem: string;
  paymentItems: string;
  paymentMethod: string;
  scrollbar_hidden: string;
  sectionTitle: string;
  slideIn: string;
  stripeIcon: string;
  stripeInfo: string;
  summary: string;
  summaryRow: string;
  total: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
