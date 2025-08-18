
import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';


const CollaborativeNotes: React.FC = () => {
  const [notes, setNotes] = useState('');
  const [notesSaved, setNotesSaved] = useState(false);
  const [savedNotes, setSavedNotes] = useState<{ note: string; timestamp: string }[]>([]);

  const handleSave = () => {
    if (!notes) return;
    const now = new Date();
    setSavedNotes([
      { note: notes, timestamp: now.toLocaleString() },
      ...savedNotes,
    ]);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
    setNotes('');
  };

  return (
    <Card className="mt-8 mb-6 p-4 border-2 border-cyan-400 rounded-lg bg-background animate-fade-in max-w-3xl mx-auto">
      <div className="font-bold mb-2 text-cyan-700">Collaborative Notes</div>
      <textarea
        className="border rounded px-3 py-2 w-full min-h-[60px]"
        placeholder="Write shared notes here... (UI only)"
        value={notes}
        onChange={e => setNotes(e.target.value)}
        aria-label="Collaborative notes"
      />
      <div className="flex justify-end mt-2">
        <Button size="sm" onClick={handleSave} disabled={!notes}>Save</Button>
      </div>
      {notesSaved && <div className="text-green-600 mt-2">Notes saved!</div>}

      {savedNotes.length > 0 && (
        <div className="mt-6">
          <div className="font-semibold mb-2 text-cyan-700">Saved Notes</div>
          <div className="space-y-2">
            {savedNotes.map((item, idx) => (
              <div key={idx} className="bg-cyan-50 border border-cyan-200 rounded p-2 text-sm">
                <div className="text-gray-800">{item.note}</div>
                <div className="text-xs text-gray-500 mt-1">{item.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default CollaborativeNotes;
