import React, { useState } from "react";
import logo from "../assets/logo.svg";
// Import your local SVG icons
import homeIcon from "../assets/home.svg";
import floorsIcon from "../assets/floor.svg";
import devicesIcon from "../assets/device.svg";
import settingsIcon from "../assets/setting.svg";
import helpIcon from "../assets/help.svg";
import chevronIcon from "../assets/chevrondown.svg";

const Header: React.FC = () => {
  const [activeButton, setActiveButton] = useState("floors"); // Default active button

  // Updated navigationItems to use your local SVG icons
  const navigationItems = [
    { id: "home", label: "Home", icon: homeIcon },
    { id: "floors", label: "Floors", icon: floorsIcon },
    { id: "devices", label: "Devices", icon: devicesIcon },
    { id: "settings", label: "Settings", icon: settingsIcon },
    { id: "help", label: "Help", icon: helpIcon },
  ];

  const handleButtonClick = (buttonId: string) => {
    setActiveButton(buttonId);
  };

  const getButtonStyle = (buttonId: string) => {
    return buttonId === activeButton
      ? { backgroundColor: "#002F50" }
      : { backgroundColor: "#E5E5E5" };
  };

  const getButtonTextColor = (buttonId: string) => {
    return buttonId === activeButton ? "text-white" : "text-gray-600";
  };

  const getIconColor = (buttonId: string) => {
    return buttonId === activeButton ? "text-white" : "text-gray-600";
  };

  return (
    <header className="px-6 py-6 min-h-[60px] font-outfit">
      <div className="flex items-center justify-between w-full">
        {/* Left side - Logo */}
        <div className="flex items-center flex-shrink-0">
          <img src={logo} alt="NexWatch Logo" className="w-8 h-8 mr-2" />
          <h1 className="m-0 text-xl font-bold text-[#008CCE] leading-none">
            Nex
            <br />
            <span className="text-gray-800 font-semibold">Watch</span>
          </h1>
        </div>

        {/* Center - Navigation */}
        <div className="flex-1 flex justify-center">
          <nav>
            <ul className="list-none m-0 p-0 flex gap-2 items-center">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <button
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl border-none text-sm font-medium transition-all duration-200 hover:opacity-90 cursor-pointer ${getButtonTextColor(
                      item.id
                    )}`}
                    style={getButtonStyle(item.id)}
                    onClick={() => handleButtonClick(item.id)}
                  >
                    <img
                      src={item.icon}
                      alt={item.label}
                      className={`w-4 h-4 ${getIconColor(item.id)}`}
                    />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right side - User Avatar with Chevron */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-[#002F50] text-white flex items-center justify-center font-semibold text-sm cursor-pointer transition-all duration-200 hover:scale-105">
            A
          </div>
          <img
            src={chevronIcon}
            alt="Dropdown"
            className="w-4 h-4 text-gray-600 cursor-pointer transition-all duration-200 hover:text-gray-800"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
