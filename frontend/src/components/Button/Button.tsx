import styles from './style.module.scss';
import type { HtmlProps } from '@/types/html';
import type { LegacyReactFC } from '@/types/react';
import type { JSX } from 'react';

type BaseProps = {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  dotted?: boolean;
  skeleton?: boolean;
  rounded?: boolean;
  wide?: boolean;
  prefix?: JSX.Element;
  suffix?: JSX.Element;
};

type MainProps = Omit<HtmlProps<'button'>, 'prefix' | 'suffix'> & BaseProps;

export const Button: LegacyReactFC<MainProps> = (props) => {
  const {
    children,
    className,
    color = 'primary100',
    size = 'md',
    rounded,
    wide,
    dotted,
    skeleton,
    prefix,
    suffix,
    ...rest
  } = props;

  const classNames = () => {
    const _classNames = [
      className,
      styles.button,
      styles[`palette-${color}`],
      styles[`size-${size}`],
    ];
    if (rounded) _classNames.push(styles.rounded);
    if (wide) _classNames.push(styles.wide);
    if (skeleton) _classNames.push(styles.skeleton);
    if (dotted) _classNames.push(styles.dotted);
    return _classNames.join(' ');
  };

  return (
    <button {...rest} className={classNames()}>
      {prefix ? <span className={styles.prefix}>{prefix}</span> : null}
      <span className={styles.contents}>{children}</span>
      {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
    </button>
  );
};
