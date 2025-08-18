import React from "react";
import { Outlet } from "react-router-dom";
import { Card } from "../components/ui/card";


const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Card className="w-full max-w-4xl flex shadow-lg overflow-hidden">
        <div className="hidden md:flex flex-col justify-center items-center bg-indigo-600 text-white p-10 w-1/2 relative">
          <div className="w-16 h-16 mb-4 rounded-lg bg-gradient-primary flex items-center justify-center shadow">
            <span className="text-2xl font-bold text-white">FV</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Faculty Portal</h1>
          <p className="text-lg mb-4">Empowering Faculty Management</p>
        </div>
        <div className="flex-1 flex flex-col justify-center p-8 bg-white dark:bg-gray-900">
          <Outlet />
        </div>
      </Card>
    </div>
  );
};

export default AuthLayout;
