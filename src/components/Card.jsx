import React from 'react';

export default function Card({ children }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      {children}
    </div>
  );
}
