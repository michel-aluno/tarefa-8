import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-white">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
