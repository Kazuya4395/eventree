export type Styles = {
  active: string;
  closed: string;
  container: string;
  content: string;
  hamburgerButton: string;
  main: string;
  mainFullWidth: string;
  mainWithSidebar: string;
  navIcon: string;
  navItem: string;
  navLink: string;
  navList: string;
  open: string;
  overlay: string;
  scrollbar_hidden: string;
  sidebar: string;
  sidebarFooter: string;
  sidebarHeader: string;
  sidebarNav: string;
  toggleButton: string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
