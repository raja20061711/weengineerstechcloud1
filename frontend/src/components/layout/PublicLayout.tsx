import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ExecutiveChatbot } from '../chat/ExecutiveChatbot';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { OpeningSplash } from '../ui/OpeningSplash';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const PublicLayout: React.FC = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col bg-[#07080C] text-slate-100 selection:bg-[#D4972C]/40 selection:text-white antialiased">
      <OpeningSplash />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ExecutiveChatbot />
    </div>
  );
};
