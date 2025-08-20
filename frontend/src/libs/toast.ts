import { toast as _toast } from 'react-toastify';
import type { ToastContent, ToastOptions } from 'react-toastify';

export type ToastType = {
  content: ToastContent<unknown>;
  options?: ToastOptions;
  status?: 'success' | 'warning' | 'info' | 'error' | 'default';
};

export const toast = ({ status, content, options }: ToastType) => {
  switch (status) {
    case 'success':
      _toast.success(content, options);
      break;

    case 'warning':
      _toast.warning(content, options);
      break;

    case 'info':
      _toast.info(content, options);
      break;

    case 'error':
      _toast.error(content, options);
      break;

    default:
      _toast(content, options);
      break;
  }
  return null;
};
