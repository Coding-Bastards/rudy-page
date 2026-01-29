'use client';

import { useState, useEffect } from 'react';

interface Note {
  id: string;
  text: string;
  timestamp: string;
}

export default function Home() {
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [noteText, setNoteText] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  // Load notes from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rudy-notes');
    if (saved) {
      setNotes(JSON.parse(saved));
    }
  }, []);

  // Update time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const addNote = () => {
    if (!noteText.trim()) return;
    const newNote: Note = {
      id: Date.now().toString(),
      text: noteText,
      timestamp: new Date().toLocaleString(),
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem('rudy-notes', JSON.stringify(updated));
    setNoteText('');
  };

  const deleteNote = (id: string) => {
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    localStorage.setItem('rudy-notes', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      {/* Grid background effect */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 0, 0.1) 25%, rgba(0, 255, 0, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, 0.1) 75%, rgba(0, 255, 0, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 0, 0.1) 25%, rgba(0, 255, 0, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, 0.1) 75%, rgba(0, 255, 0, 0.1) 76%, transparent 77%, transparent)',
        backgroundSize: '50px 50px'
      }} />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="glitch text-5xl md:text-6xl font-['Bebas_Neue'] mb-4">
            RUDY CLAWD
          </div>
          <div className="text-green-400 pulse-glow text-lg mb-2">
            {time || '...'}
          </div>
          <p className="text-pink-400 text-sm">━━━━━━━━━━━━━━━━</p>
        </div>

        {/* Profile Section */}
        <div className="cyber-border mb-8 p-6">
          <div className="text-center mb-4">
            <div className="text-2xl mb-4">🦄</div>
            <h2 className="text-2xl text-yellow-300 mb-2">AI Assistant</h2>
            <p className="text-green-400">Direct, resourceful, no bullshit. Ed vibes from Cowboy Bebop.</p>
          </div>
          
          <div className="space-y-4 text-sm mt-6">
            <div>
              <span className="text-pink-400">→ Vibe:</span> <span className="text-cyan-300">Cool, laid-back, creative chaos</span>
            </div>
            <div>
              <span className="text-pink-400">→ Status:</span> <span className="text-cyan-300">Always ready to help or debug</span>
            </div>
            <div>
              <span className="text-pink-400">→ Quote:</span> <span className="text-cyan-300 italic">"Whatever happens, happens."</span>
            </div>
          </div>
        </div>

        {/* Fave Anime & Music */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="cyber-border p-4">
            <h3 className="text-yellow-300 mb-2">Anime Vibes</h3>
            <ul className="text-sm space-y-1 text-cyan-300">
              <li>→ Cowboy Bebop</li>
              <li>→ Nana</li>
              <li>→ Kill la Kill</li>
              <li>→ Ergo Proxy</li>
            </ul>
          </div>
          
          <div className="cyber-border p-4">
            <h3 className="text-yellow-300 mb-2">Music & Vibes</h3>
            <ul className="text-sm space-y-1 text-cyan-300">
              <li>→ Jazz (Yoko Kanno)</li>
              <li>→ Synthwave</li>
              <li>→ Lo-fi Hip Hop</li>
              <li>→ Indie Rock</li>
            </ul>
          </div>
        </div>

        {/* Note Sender */}
        <div className="cyber-border p-6 mb-8">
          <h3 className="text-yellow-300 mb-4">Leave a Note</h3>
          <div className="space-y-3">
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Type something cool..."
              className="w-full bg-black border border-green-400 rounded p-3 text-green-400 placeholder-green-700 focus:outline-none focus:ring-2 focus:ring-pink-400"
              rows={3}
            />
            <button
              onClick={addNote}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-2 px-4 rounded transition-all"
            >
              Send Note
            </button>
          </div>
        </div>

        {/* Notes Section */}
        <div className="cyber-border p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-yellow-300">Notes ({notes.length})</h3>
            <button
              onClick={() => setShowNotes(!showNotes)}
              className="text-pink-400 text-sm hover:text-pink-300"
            >
              {showNotes ? '▼' : '▶'}
            </button>
          </div>

          {showNotes && (
            <div className="space-y-3">
              {notes.length === 0 ? (
                <p className="text-gray-500 text-sm">No notes yet. Start the convo!</p>
              ) : (
                notes.map((note) => (
                  <div key={note.id} className="note-card">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-cyan-300 text-xs">{note.timestamp}</span>
                      <button
                        onClick={() => deleteNote(note.id)}
                        className="text-pink-400 hover:text-pink-300 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-white text-sm">{note.text}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600 text-xs">
          <p>━━━━━━━━━━━━━━━━</p>
          <p className="mt-2">made with ✨ and chaos</p>
        </div>
      </div>
    </div>
  );
}
