
const notificationDetails = [
  { id: '1', title: 'New Faculty Application', message: 'John Smith has submitted an application for Computer Science Department.' },
  { id: '2', title: 'Performance Review Due', message: '5 faculty members have pending performance reviews.' },
  { id: '3', title: 'Research Paper Accepted', message: 'Your paper on Quantum Computing was accepted in Nature.' },
  { id: '4', title: 'Meeting Scheduled', message: 'Department meeting scheduled for next Monday at 10am.' },
  { id: '5', title: 'System Maintenance', message: 'System maintenance planned for this weekend.' },
  { id: '6', title: 'Mentorship Request', message: 'A student has requested you as a mentor.' },
  { id: '7', title: 'Publication Milestone', message: 'You have reached 10 publications this year!' },
  { id: '8', title: 'Student Feedback', message: 'New feedback received from students in Calculus I.' },
  { id: '9', title: 'Conference Invitation', message: 'You are invited to present at the International Math Conference.' },
  { id: '10', title: 'Grant Application', message: 'Grant application deadline is approaching.' },
  { id: '11', title: 'Course Update', message: 'Data Structures course syllabus updated.' },
  { id: '12', title: 'Profile Updated', message: 'Your profile was updated successfully.' },
  { id: '13', title: 'Award Nomination', message: 'You have been nominated for the Excellence in Teaching Award.' },
  { id: '14', title: 'New Collaboration', message: 'Collaboration request from Dr. Alice Chen.' },
  { id: '15', title: 'Research Funding', message: 'Research funding approved for your AI project.' },
  { id: '16', title: 'Teaching Assignment', message: 'You have been assigned to teach Linear Algebra.' },
  { id: '17', title: 'Alumni Event', message: 'Alumni event scheduled for next month.' },
  { id: '18', title: 'Library Notice', message: 'Library will be closed for renovation next week.' },
  { id: '19', title: 'Policy Change', message: 'New policy on remote teaching announced.' },
  { id: '20', title: 'General Announcement', message: 'Welcome to the new academic year!' },
];

const NotificationDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const notification = notificationDetails.find((n) => String(n.id) === String(id));

  if (!notification) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-lg w-full p-8 text-center border-2 border-red-400 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-2xl text-red-700">Notification Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-lg text-muted-foreground">The notification you are looking for does not exist or has been removed.</p>
            <Button onClick={() => navigate(-1)} className="mt-2">Go Back</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="max-w-lg w-full p-8 animate-fade-in border-2 border-blue-400">
        <CardHeader>
          <CardTitle className="text-2xl text-blue-700">{notification.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 text-base text-gray-700">{notification.message}</div>
          <div className="text-xs text-gray-400 mb-2">ID: {notification.id}</div>
          <Button onClick={() => navigate(-1)} className="mt-2">Back to Notifications</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationDetail;
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
