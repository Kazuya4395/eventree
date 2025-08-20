import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

export const PublicPageLayout: LegacyReactFC = ({ children }) => (
  <main className={styles.wrapper}>{children}</main>
);
