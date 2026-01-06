import { toast, ToastOptions } from 'react-hot-toast';

const commonToastStyles: React.CSSProperties = {
  borderRadius: '0.5rem',
  padding: '0.75rem 1rem',
  fontSize: '0.875rem',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
};

const successToastOptions: ToastOptions = {
  duration: 2000,
  style: {
    ...commonToastStyles,
    background: '#DCFCE7',
    color: '#166534',
    border: '1px solid #86EFAC'
  }
};

const errorToastOptions: ToastOptions = {
  duration: 4000,
  style: {
    ...commonToastStyles,
    background: '#FEE2E2',
    color: '#B91C1C',
    border: '1px solid #FCA5A5'
  }
};

export const showSuccessToast = (message: string, options?: ToastOptions) => {
  return toast.success(message, { ...successToastOptions, ...options });
};

export const showErrorToast = (message: string, options?: ToastOptions) => {
  return toast.error(message, { ...errorToastOptions, ...options });
};

export const showLoadingToast = (message: string, options?: ToastOptions) => {
  return toast.loading(message, {
    ...options,
    style: {
      ...commonToastStyles,
      ...options?.style
    }
  });
};

export const dismissToast = (toastId: string) => {
  toast.dismiss(toastId);
};

export const updateToast = (
  toastId: string, 
  type: 'success' | 'error' | 'loading', 
  message: string, 
  options?: ToastOptions
) => {
  const toastOptions = type === 'success' 
    ? successToastOptions 
    : type === 'error' 
      ? errorToastOptions 
      : {};
      
  toast[type](message, { 
    id: toastId, 
    ...toastOptions, 
    ...options 
  });
};
