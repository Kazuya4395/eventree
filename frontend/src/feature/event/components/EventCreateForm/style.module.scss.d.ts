export type Styles = {
  actions: string;
  checkbox: string;
  checkboxField: string;
  checkboxGroup: string;
  checkboxLabel: string;
  container: string;
  description: string;
  error: string;
  errorMessage: string;
  field: string;
  fieldRow: string;
  form: string;
  header: string;
  input: string;
  label: string;
  premium: string;
  premiumNote: string;
  required: string;
  scrollbar_hidden: string;
  section: string;
  sectionContent: string;
  sectionTitle: string;
  select: string;
  textarea: string;
  title: string;
  toggleField: string;
  toggleGroup: string;
  toggleLabel: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
