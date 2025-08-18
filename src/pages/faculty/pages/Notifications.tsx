import React from 'react';
import { useStore } from '../../../store/useStore';
import NotificationsList from '../components/NotificationsList';
import { useNavigate } from 'react-router-dom';

const FacultyNotificationsPage: React.FC = () => {
  const notifications = useStore(s => s.notifications);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-2xl p-6">
        <NotificationsList notifications={notifications.slice().reverse()} onView={id => navigate(`/faculty/notifications/${id}`)} />
      </div>
    </div>
  );
};

export default FacultyNotificationsPage;
