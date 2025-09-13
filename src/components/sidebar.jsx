import React, { useState } from "react";
import { assets } from "../../assets/assets";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);

  return (
    <div
      className={`sidebar bg-gray-200 min-h-screen transition-all duration-300 flex flex-col justify-between ${
        extended ? "w-48" : "w-16"
      }`}
    >
      {/* Toggle Button */}
      <div className="top flex flex-col items-start p-3">
        <div className="w-full flex justify-start">
          <img
            src={assets.menu_icon}
            alt="Toggle Menu"
            className="w-10 h-10 cursor-pointer my-4 p-2 rounded-full hover:bg-gray-300 transition "
            onClick={() => setExtended(!extended)}
          />
        </div>

        {/* New Chat */}
        <div className="flex flex-row items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-300 transition text-gray-600 justify-start">
          <img src={assets.plus_icon} alt="New Chat" className="w-6 h-6.5" />
          {extended && <p className="text-sm">New Chat</p>}
        </div>
      </div>

      {/* Recent */}
      {extended && (
        <div className="recent flex flex-col w-full px-2">
          <p className="text-xs text-gray-500 px-2 py-2">Recent</p>
          <div className="recent-entry flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer hover:bg-gray-300 transition">
            <img
              src={assets.message_icon}
              alt="Recent Chat"
              className="w-6 h-6"
            />
            <p className="text-sm">What is React...</p>
          </div>
        </div>
      )}

      {/* Bottom Section */}
      <div className="bottom flex flex-col items-start p-3 justify-start">
        {[
          { icon: assets.question_icon, label: "Help" },
          { icon: assets.history_icon, label: "Activity" },
          { icon: assets.setting_icon, label: "Settings" },
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-300 transition text-gray-600"
          >
            <img src={item.icon} alt={item.label} className="w-6 h-6" />
            {extended && <p className="text-sm">{item.label}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
