import styles from './style.module.scss';
import type { HtmlProps } from '@/types/html';
import type { LegacyReactFC } from '@/types/react';

type BaseProps = {
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

type MainProps = Omit<HtmlProps<'input'>, 'size'> & BaseProps;

export const CheckBox: LegacyReactFC<MainProps> = (props) => {
  const { id, size = 'md', children, disabled, ...rest } = props;
  const _id = id ? id : Math.random().toString(32).substring(2);
  const classNames = [styles.checkbox];
  if (disabled) classNames.push(styles.disabled);

  return (
    <label className={classNames.join(' ')} id={_id}>
      <input {...rest} type="checkbox" disabled={disabled} aria-labelledby={_id} />
      <span className={[styles.content, styles[`size-${size}`]].join(' ')} />
      {children ? <span className={styles.label}>{children}</span> : null}
    </label>
  );
};
