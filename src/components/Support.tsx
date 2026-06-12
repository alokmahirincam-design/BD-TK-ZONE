/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageCircle, X, Send, MessageSquare, Phone, Mail } from 'lucide-react';

interface SupportLink {
  platform: 'telegram' | 'whatsapp' | 'messenger' | 'email';
  url: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

interface SupportProps {
  supportLinks: SupportLink[];
}

export default function Support({ supportLinks }: SupportProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'telegram':
        return <MessageSquare className="h-5 w-5" />;
      case 'whatsapp':
        return <Send className="h-5 w-5" />;
      case 'messenger':
        return <MessageCircle className="h-5 w-5" />;
      case 'email':
        return <Mail className="h-5 w-5" />;
      default:
        return <Phone className="h-5 w-5" />;
    }
  };

  if (!supportLinks || supportLinks.length === 0) {
    return null;
  }

  return (
    <>
      {/* Floating Action Button */}
      <button
        id="support-fab-button"
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-32 md:bottom-6 right-6 z-40 p-4 rounded-full shadow-lg transition-all transform hover:scale-110 ${
          isOpen
            ? 'bg-red-500 hover:bg-red-600'
            : 'bg-teal-600 hover:bg-teal-700 animate-bounce'
        }`}
        title="সাপোর্ট / Support"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <MessageCircle className="h-6 w-6 text-white" />
        )}
      </button>

      {/* Support Panel Popup */}
      {isOpen && (
        <div
          id="support-panel"
          className="fixed bottom-48 md:bottom-24 right-6 z-40 bg-white rounded-3xl shadow-2xl border border-slate-200 w-72 overflow-hidden animate-slide-up"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 p-4 text-white">
            <h3 className="font-bold text-base font-display">আমাদের সাথে যোগাযোগ করুন</h3>
            <p className="text-xs text-teal-100 mt-0.5">
              আমরা সাহায্য করতে এখানে আছি। আপনার সুবিধাজনক মাধ্যমে যোগাযোগ করুন।
            </p>
          </div>

          {/* Support Links List */}
          <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
            {supportLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50/80 transition-colors cursor-pointer group`}
              >
                <div className={`p-2.5 rounded-xl text-white ${link.color} group-hover:scale-110 transition-transform`}>
                  {getPlatformIcon(link.platform)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {link.platform.toUpperCase()}
                  </div>
                  <div className="text-sm font-semibold text-slate-800 truncate">
                    {link.label}
                  </div>
                </div>
                <div className="text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Send className="h-4 w-4" />
                </div>
              </a>
            ))}
          </div>

          {/* Footer Note */}
          <div className="bg-slate-50/50 p-3 border-t border-slate-100 text-center">
            <p className="text-[10px] text-slate-400 font-mono">
              24/7 গ্রাহক সেবা • Customer Support Available
            </p>
          </div>
        </div>
      )}

      {/* Background Overlay to close panel */}
      {isOpen && (
        <div
          id="support-overlay"
          className="fixed inset-0 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
