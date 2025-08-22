export type Styles = {
  aiContent: string;
  aiDescription: string;
  aiIcon: string;
  aiSection: string;
  fileInput: string;
  imageActions: string;
  imagePreview: string;
  previewImage: string;
  scrollbar_hidden: string;
  sectionTitle: string;
  uploadArea: string;
  uploadIcon: string;
  uploadLabel: string;
  uploadSubtext: string;
  uploadText: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
