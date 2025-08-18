import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';

interface Notification {
  id: string | number;
  title: string;
}

interface NotificationsListProps {
  notifications: Notification[];
  onView: (id: string | number) => void;
}

const NotificationsList: React.FC<NotificationsListProps> = ({ notifications, onView }) => (
  <Card>
    <CardHeader>
      <CardTitle>Recent Notifications</CardTitle>
    </CardHeader>
    <CardContent>
      {notifications.length === 0 ? (
        <div>No notifications.</div>
      ) : (
        <ul className="divide-y">
          {notifications.map((n, i) => (
            <li key={i} className="flex justify-between items-center py-2">
              <div>{n.title}</div>
              <Button size="sm" variant="ghost" onClick={() => onView(n.id)}>View</Button>
            </li>
          ))}
        </ul>
      )}
    </CardContent>
  </Card>
);

export default NotificationsList;
