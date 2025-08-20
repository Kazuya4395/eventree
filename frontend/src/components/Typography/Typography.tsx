import styles from "./style.module.scss";
import type { HtmlProps } from "@/types/html";
import type { LegacyReactFC } from "@/types/react";
import type { ElementType } from "react";

type BaseProps = {
  tag?: ElementType;
  size?: "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
  color?: string;
  fontWeight?: "thin" | "normal" | "bold";
  lineHeight?: "xs" | "sm" | "md" | "lg" | "xl";
  letterSpacing?: "narrow" | "normal" | "wide";
  ellipsisLine?: number;
};

type MainProps = HtmlProps<"div"> & BaseProps;

export const Typography: LegacyReactFC<MainProps> = (props) => {
  const {
    tag: Component = "span",
    children,
    className,
    ellipsisLine,
    color = "black100",
    size = "md",
    fontWeight = "normal",
    lineHeight = "md",
    letterSpacing = "normal",
    ...rest
  } = props;
  const classNames = [
    className,
    styles.typography,
    styles[`palette-${color}`],
    styles[`fontSize-${size}`],
    styles[`fontWeight-${fontWeight}`],
    styles[`lineHeight-${lineHeight}`],
    styles[`letterSpacing-${letterSpacing}`],
  ];
  if (ellipsisLine) {
    classNames.push(styles.ellipsisLine);
    classNames.push(styles[`line_${ellipsisLine}`]);
  }
  return (
    <Component
      {...rest}
      suppressHydrationWarning
      className={classNames.join(" ")}
    >
      {children}
    </Component>
  );
};
