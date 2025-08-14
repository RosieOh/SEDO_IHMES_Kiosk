"use client";

import React, { useState } from 'react';

const RightContent: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  // 시간 업데이트
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).replace(/\./g, '-');
  };

  const menuItems = [
    {
      id: 'wo-confirm',
      title: 'WO Confirm',
      description: 'Assign machines & priorities',
      icon: '⚙️',
      badge: 3
    },
    {
      id: 'worker',
      title: 'Worker',
      description: 'Accept and manage Work Orders',
      icon: '👷',
      badge: 2
    },
    {
      id: 'wo-implement',
      title: 'WO Implement',
      description: 'Accept and manage Work Orders',
      icon: '📋',
      badge: null
    },
    {
      id: 'prod-result',
      title: 'Prod. Result Input',
      description: 'Enter production result data',
      icon: '📊',
      badge: 6
    },
    {
      id: 'label-control',
      title: 'Label Control',
      description: 'Pallet label control & printing',
      icon: '🏷️',
      badge: null
    },
    {
      id: 'maint-plan',
      title: 'Maint. Op Plan',
      description: 'Preventive maintenance calendar',
      icon: '🔧',
      badge: 9
    },
    {
      id: 'material-pickup',
      title: 'Material Pick-Up',
      description: 'Taking raw materials from the warehouse',
      icon: '📦',
      badge: null
    },
    {
      id: 'material-input',
      title: 'Material Input',
      description: 'Quantity of raw materials input into the M/C',
      icon: '🔄',
      badge: null
    },
    {
      id: 'inspection',
      title: 'Inspection',
      description: 'Check the inspection Result',
      icon: '✅',
      badge: null
    }
  ];

  return (
    <div className="w-full h-screen bg-gray-100 flex justify-center items-center">
      <div className="w-full max-w-6xl h-full bg-gray-50 flex flex-col shadow-2xl overflow-hidden">
        <div className="bg-blue-800 text-white p-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="text-2xl">⚙️</div>
            <h1 className="text-2xl font-bold">IN-House MES</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="text-xl">👤</div>
              <span className="text-lg">Nguyễn</span>
            </div>
            <div className="text-lg">
              {formatDate(currentTime)} {formatTime(currentTime)}
            </div>
            <button className="bg-red-600 p-2 rounded-lg hover:bg-red-700 transition-colors">
              <div className="text-white text-lg">🔒</div>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-3 gap-4 h-full">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer relative"
              >
                {item.badge && (
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                    {item.badge}
                  </div>
                )}
                <div className="text-center">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="bg-gray-200 p-4 flex justify-center">
          <button className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2">
            <span className="text-lg">←</span>
            <span className="text-base font-medium">Back to User Selection</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightContent;