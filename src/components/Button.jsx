import React from 'react';

export default function Button({ children, variant = 'primary', type = 'button', onClick, disabled = false }) {
  const cores = variant === 'secondary'
    ? 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700'
    : 'bg-blue-600 text-white hover:bg-blue-700';

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={'rounded px-4 py-2 font-medium disabled:cursor-not-allowed disabled:opacity-60 ' + cores}>
      {children}
    </button>
  );
}
