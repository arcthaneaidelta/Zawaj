"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { ShieldCheck, MessageCircle } from "lucide-react";

interface Message {
  id: string;
  content: string;
  status: string;
  senderId: number;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/messages")
      .then(res => res.json())
      .then(data => {
        if (data.success) setMessages(data.data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-[var(--color-brown)] mb-2">Vos Messages</h1>
        <p className="text-[var(--color-brown)]/60">Environnement sécurisé et supervisé par l'équipe de modération (Option Wali active).</p>
      </div>

      <div className="space-y-4">
        {loading ? (
          <p className="text-[var(--color-brown)]/50">Chargement des messages sécurisés...</p>
        ) : messages.length > 0 ? (
          messages.map(msg => (
            <Card key={msg.id} className="p-6 border-l-4 border-l-[var(--color-primary)] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-[var(--color-brown)] flex items-center gap-2">
                  <MessageCircle size={16} className="text-[var(--color-primary)]" /> Profil #{msg.senderId}
                </span>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium flex items-center gap-1">
                  <ShieldCheck size={12} /> {msg.status === 'APPROVED' ? "Approuvé" : msg.status}
                </span>
              </div>
              <p className="text-[var(--color-brown)]/80 text-sm mt-3">{msg.content}</p>
            </Card>
          ))
        ) : (
          <p className="text-[var(--color-brown)]/50">Aucun message pour le moment.</p>
        )}
      </div>
    </div>
  );
}
