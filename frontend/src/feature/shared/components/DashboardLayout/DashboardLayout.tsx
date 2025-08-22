"use client";
import { ReactNode, useState } from "react";
import styles from "./style.module.scss";
import { Typography } from "@/components/Typography";
import {
  MdDashboard,
  MdEvent,
  MdAnalytics,
  MdSettings,
  MdMenu,
  MdChevronLeft,
  MdChevronRight,
} from "react-icons/md";

interface SideNavItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

interface DashboardLayoutProps {
  children: ReactNode;
  currentPath?: string;
}

const sideNavItems: SideNavItem[] = [
  {
    id: "overview",
    label: "ホーム",
    href: "/dashboard",
    icon: <MdDashboard size={20} />,
  },
  {
    id: "events",
    label: "イベント管理",
    href: "/dashboard/events",
    icon: <MdEvent size={20} />,
  },
  {
    id: "settings",
    label: "設定",
    href: "/dashboard/settings",
    icon: <MdSettings size={20} />,
  },
];

export const DashboardLayout = ({
  children,
  currentPath,
}: DashboardLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={styles.container}>
      {/* ハンバーガーメニューボタン（モバイル時のみ） */}
      <button
        className={styles.hamburgerButton}
        onClick={toggleSidebar}
        aria-label="サイドナビゲーションを開閉"
      >
        <MdMenu size={24} />
      </button>

      {/* サイドナビゲーション */}
      <aside
        className={`${styles.sidebar} ${
          isSidebarOpen ? styles.open : styles.closed
        }`}
      >
        <div className={styles.sidebarHeader}>
          {isSidebarOpen && (
            <Typography tag="h2" size="lg" color="white100">
              EventTree
            </Typography>
          )}
        </div>
        <nav className={styles.sidebarNav}>
          <ul className={styles.navList}>
            {sideNavItems.map((item) => (
              <li key={item.id} className={styles.navItem}>
                <a
                  href={item.href}
                  className={`${styles.navLink} ${
                    currentPath === item.href ? styles.active : ""
                  }`}
                  title={item.label}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  {isSidebarOpen && (
                    <Typography color="white100" size="sm">
                      {item.label}
                    </Typography>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* サイドナビ最下部の開閉ボタン */}
        <div className={styles.sidebarFooter}>
          <button
            className={styles.toggleButton}
            onClick={toggleSidebar}
            aria-label={
              isSidebarOpen ? "サイドナビを閉じる" : "サイドナビを開く"
            }
          >
            {isSidebarOpen ? (
              <MdChevronLeft size={24} />
            ) : (
              <MdChevronRight size={24} />
            )}
          </button>
        </div>
      </aside>

      {/* オーバーレイ（モバイル用） */}
      {isSidebarOpen && (
        <div className={styles.overlay} onClick={toggleSidebar}></div>
      )}

      {/* メインコンテンツエリア */}
      <main
        className={`${styles.main} ${
          isSidebarOpen ? styles.mainWithSidebar : styles.mainFullWidth
        }`}
      >
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
};
