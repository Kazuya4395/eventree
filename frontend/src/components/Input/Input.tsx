/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { forwardRef } from 'react';
import styles from './style.module.scss';
import type { ComponentPropsWithoutRef } from 'react';
import type { JSX } from 'react';

type BaseProps = {
  wide?: boolean;
  status?: 'error' | 'warning' | 'default';
  size?: 'sm' | 'md' | 'lg';
  prefix?: JSX.Element;
  suffix?: JSX.Element;
};

type MainProps = Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'prefix' | 'suffix'> &
  BaseProps;

export const Input = forwardRef<HTMLInputElement, MainProps>((props, ref) => {
  const {
    className,
    disabled,
    size = 'md',
    status = 'default',
    wide,
    prefix,
    suffix,
    ...rest
  } = props;

  const classNames = () => {
    const classNames = [
      styles.wrapper,
      styles[`size-${size}`],
      styles[`status-${status}`],
    ];
    if (disabled) classNames.push(styles.disabled);
    if (wide) classNames.push(styles.wide);
    return classNames.join(' ');
  };

  return (
    <div className={classNames()}>
      {prefix ? <span className={styles.prefix}>{prefix}</span> : null}
      <input
        {...rest}
        ref={ref}
        disabled={disabled}
        className={[className, styles.input].join(' ')}
      />
      {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
    </div>
  );
});

Input.displayName = 'Input';
