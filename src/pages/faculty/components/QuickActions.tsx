import React from 'react';
import { Button } from '../../../components/ui/button';

interface QuickActionsProps {
  onMarkAttendance: () => void;
  onUploadMaterials: () => void;
  onStartMeeting: () => void;
}


const QuickActions: React.FC<QuickActionsProps> = ({ onMarkAttendance, onUploadMaterials, onStartMeeting }) => (
  <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center items-stretch w-full">
    <Button
      onClick={onMarkAttendance}
      className="flex-1 min-w-[140px] py-3 text-base font-semibold rounded-lg shadow-md bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800 transition-all duration-150"
    >
      Mark Attendance
    </Button>
    <Button
      onClick={onUploadMaterials}
      className="flex-1 min-w-[140px] py-3 text-base font-semibold rounded-lg shadow-md bg-gradient-to-r from-green-500 to-green-700 text-white hover:from-green-600 hover:to-green-800 transition-all duration-150"
    >
      Upload Materials
    </Button>
    <Button
      onClick={onStartMeeting}
      className="flex-1 min-w-[140px] py-3 text-base font-semibold rounded-lg shadow-md bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 transition-all duration-150"
    >
      Start Meeting
    </Button>
  </div>
);

export default QuickActions;
