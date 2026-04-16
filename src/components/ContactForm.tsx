import React, { useState } from 'react';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface ContactFormProps {
  onAuthRequired: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onAuthRequired }) => {
  const { session } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!session) {
      onAuthRequired();
      return;
    }

    if (!name || !email || !subject || !message) {
      setError('Sva polja su obavezna');
      return;
    }

    setLoading(true);

    try {
      const contactData = {
        user_id: session.user.id,
        name,
        email,
        subject,
        message,
        status: 'pending',
      };

      const { error: dbError } = await supabase
        .from('contacts')
        .insert([contactData]);

      if (dbError) throw dbError;

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(
        `${supabaseUrl}/functions/v1/send-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${supabaseAnonKey}`,
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Greška pri slanju poruke');
      }

      await supabase
        .from('contacts')
        .update({ status: 'sent' })
        .eq('id', contactData);

      setSuccess('Poruka je uspešno poslata!');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');

      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Greška pri slanju poruke');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Ime</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-gray-800/50 border border-cyan-400/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition"
            placeholder="Tvoje ime"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-800/50 border border-cyan-400/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition"
            placeholder="tvoj@email.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Naslov</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full bg-gray-800/50 border border-cyan-400/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition"
          placeholder="Naslov poruke"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Poruka</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="w-full bg-gray-800/50 border border-cyan-400/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition resize-none"
          placeholder="Tvoja poruka..."
        />
      </div>

      {error && (
        <div className="flex items-center gap-3 bg-red-500/20 border border-red-500/50 rounded-lg p-4">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-3 bg-green-500/20 border border-green-500/50 rounded-lg p-4">
          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
          <p className="text-green-300 text-sm">{success}</p>
        </div>
      )}

      {!session && (
        <div className="flex items-center gap-3 bg-cyan-500/20 border border-cyan-500/50 rounded-lg p-4">
          <AlertCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <p className="text-cyan-300 text-sm">Morate biti prijavljeni da pošaljete poruku</p>
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !session}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Send className="w-5 h-5" />
        {loading ? 'Slanje...' : 'Pošalji poruku'}
      </button>
    </form>
  );
};
