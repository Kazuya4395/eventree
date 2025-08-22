import { PublicHeader } from "../PublicHeader";
import { PublicFooter } from "../PublicFooter";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

export const PublicPageLayout: LegacyReactFC = ({ children }) => (
  <div className={styles.layout}>
    <PublicHeader />
    <main className={styles.main}>{children}</main>
    <PublicFooter />
  </div>
);
