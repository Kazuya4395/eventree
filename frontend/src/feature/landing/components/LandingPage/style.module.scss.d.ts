export type Styles = {
  container: string;
  cta: string;
  ctaButtons: string;
  ctaContent: string;
  ctaSubtitle: string;
  ctaTitle: string;
  eventExamples: string;
  eventIllustration: string;
  exampleCard: string;
  exampleGrid: string;
  featureCard: string;
  featureGrid: string;
  featureIcon: string;
  features: string;
  float: string;
  hero: string;
  heroButtons: string;
  heroContent: string;
  heroImage: string;
  heroSubtitle: string;
  heroTitle: string;
  howToUse: string;
  scrollbar_hidden: string;
  sectionContainer: string;
  sectionTitle: string;
  stepCard: string;
  stepGrid: string;
  stepNumber: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
