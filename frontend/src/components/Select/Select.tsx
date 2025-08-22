// eslint-disable-next-line import/no-named-as-default
import clsx from 'clsx';
import React, { useState, forwardRef } from 'react';
import styles from './style.module.scss';
import type { ComponentPropsWithoutRef } from 'react';

type BaseProps = {
  wide?: boolean;
  status?: 'error' | 'warning' | 'default';
  size?: 'sm' | 'md' | 'lg';
};

type MainProps = Omit<ComponentPropsWithoutRef<'select'>, 'size'> & BaseProps;

export const Select = forwardRef<HTMLSelectElement, MainProps>((props, ref) => {
  const {
    className,
    disabled,
    size = 'md',
    status = 'default',
    wide,
    children,
    ...rest
  } = props;
  const [focus, setFocus] = useState(false);

  const classNames = () => {
    const classNames = [
      styles.wrapper,
      styles[`size-${size}`],
      styles[`status-${status}`],
    ];
    if (disabled) classNames.push(styles.disabled);
    if (wide) classNames.push(styles.wide);
    if (focus) classNames.push(styles.focus);
    return classNames.join(' ');
  };

  return (
    <div className={classNames()}>
      <select
        {...rest}
        ref={ref}
        disabled={disabled}
        className={clsx(className, styles.select)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}>
        {children}
      </select>
    </div>
  );
});

Select.displayName = 'Select';
