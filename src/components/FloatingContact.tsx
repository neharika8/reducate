"use client";

import { MessageCircle } from "lucide-react";

export default function FloatingContact() {
  return (
    <a
      href="#"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition z-50"
    >
      <MessageCircle size={28} />
    </a>
  );
}