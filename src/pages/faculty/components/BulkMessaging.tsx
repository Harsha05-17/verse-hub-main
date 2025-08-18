

import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';

const BulkMessaging: React.FC = () => {
  const [bulkMessage, setBulkMessage] = useState('');
  const [bulkSent, setBulkSent] = useState(false);
  const [sentMessages, setSentMessages] = useState<{ message: string; timestamp: string }[]>([]);

  const handleSend = () => {
    if (!bulkMessage) return;
    const now = new Date();
    setSentMessages([
      { message: bulkMessage, timestamp: now.toLocaleString() },
      ...sentMessages,
    ]);
    setBulkSent(true);
    setTimeout(() => setBulkSent(false), 2000);
    setBulkMessage('');
  };

  return (
    <Card className="mt-8 mb-6 p-4 border-2 border-orange-400 rounded-lg bg-background animate-fade-in max-w-3xl mx-auto">
      <div className="font-bold mb-2 text-orange-700">Bulk Messaging</div>
      <textarea
        className="border rounded px-3 py-2 w-full min-h-[60px]"
        placeholder="Type your message... (UI only)"
        value={bulkMessage}
        onChange={e => setBulkMessage(e.target.value)}
        aria-label="Bulk message"
      />
      <div className="flex justify-end mt-2">
        <Button size="sm" onClick={handleSend} disabled={!bulkMessage}>Send</Button>
      </div>
      {bulkSent && <div className="text-green-600 mt-2">Message sent to all faculty!</div>}

      {sentMessages.length > 0 && (
        <div className="mt-6">
          <div className="font-semibold mb-2 text-orange-700">Sent Messages</div>
          <div className="space-y-2">
            {sentMessages.map((msg, idx) => (
              <div key={idx} className="bg-orange-50 border border-orange-200 rounded p-2 text-sm">
                <div className="text-gray-800">{msg.message}</div>
                <div className="text-xs text-gray-500 mt-1">{msg.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default BulkMessaging;
