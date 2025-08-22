import React from 'react';
import styles from './style.module.scss';
import type { HtmlProps } from '@/types/html';

type BaseProps = {
  size?: 'sm' | 'md' | 'lg';
};

type MainProps = Omit<HtmlProps<'input'>, 'size'> & BaseProps;

export const Toggle: React.FC<MainProps> = (props) => {
  const { id, size = 'md', ...rest } = props;
  const _id = id ? id : Math.random().toString(32).substring(2);
  const classNames = [styles.toggle, styles[`size-${size}`]];

  return (
    <div className={classNames.join(' ')}>
      <input {...rest} type="checkbox" id={_id} />
      <label htmlFor={_id} />
    </div>
  );
};
