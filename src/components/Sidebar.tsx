import React from "react";

// Import images from local assets folder
import menuIcon from "../assets/Sidebar/collapse.svg";
import searchIcon from "../assets/Sidebar/search.svg";
import reclinerImg from "../assets/Sidebar/1.png";
import foggerImg from "../assets/Sidebar/2.png";
import projectorImg from "../assets/Sidebar/3.png";
import jblImg from "../assets/Sidebar/4.png";
import honeywellImg from "../assets/Sidebar/5.png";
import hikvisionImg from "../assets/Sidebar/6.png";
import image1 from "../assets/Floor/1.png";
import image2 from "../assets/Floor/2.png";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void; // Add toggle function prop
}

const deviceData = [
  {
    name: "MotoMotion Experience Recliner",
    count: 2,
    image: reclinerImg,
  },
  {
    name: "Fogger900 Smoke Machine",
    count: 2,
    image: foggerImg,
  },
  {
    name: "Christie DWU960ST Laser Projector",
    count: 1,
    image: projectorImg,
  },
  {
    name: "JBL Control 52 Mount Satellite Loudspeaker",
    count: 4,
    image: jblImg,
  },
];

const cameraData = [
  {
    name: "Honeywell Fixed IR Dome",
    count: 4,
    image: honeywellImg,
  },
  {
    name: "Hikvision Ds-2cd2142 IP Network Cam",
    count: 4,
    image: hikvisionImg,
  },
];

const exhibitData = [
  {
    name: "Lord Rama's Hand-made Engraved Composite Bow",
    count: 1,
    image: image1,
  },
  {
    name: "Bronze Statue of Lord Rama hunting the golden deer",
    count: 1,
    image: image2,
  },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  return (
    <aside
      className={`
    ${isOpen ? "w-[350px] p-5" : "w-0 p-0"} 
    bg-gray-900 
    text-white 
    transition-all 
    duration-300 
    overflow-y-auto 
    hide-scrollbar    
    h-[90vh] 
    rounded-3xl
  `}
    >
      {isOpen && (
        <div>
          {/* Header area */}
          <div className="flex items-center gap-3 mb-5 pt-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                console.log("Collapse button clicked!"); // Debug log
                onToggle();
              }}
              className="w-10 h-10 rounded-full bg-white p-2 border-2 border-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <img
                src={menuIcon}
                alt="collapse menu"
                className="w-4 h-4 object-cover pointer-events-none"
              />
            </button>

            {/* Search box */}
            <div className="flex-1 flex items-center h-10 bg-white rounded-3xl px-4">
              <input
                type="text"
                placeholder="Search anything here"
                className="w-full border-none outline-none text-sm text-gray-800 bg-transparent font-medium tracking-wide"
              />
            </div>

            <button className="w-10 h-10 rounded-full bg-white p-2 ml-2 border-2 border-gray-800 hover:bg-gray-100 transition-colors">
              <img
                src={searchIcon}
                alt="search"
                className="w-4 h-4 object-cover"
              />
            </button>
          </div>

          {/* Floor title */}
          <div className="mb-5">
            <h2 className="text-xl font-semibold m-0 text-white">
              Everything in the 1<sup>st</sup> Floor
            </h2>
          </div>

          <hr className="border-none border-b border-gray-600 mb-5" />

          {/* Active Devices Section */}
          <div className="flex items-center mb-3">
            <span className="text-lg font-medium flex-1">Active Devices</span>
            <span className="text-base text-gray-200 cursor-pointer hover:text-white transition-colors">
              View all <span className="text-lg">→</span>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {deviceData.map((device, idx) => (
              <div
                key={idx}
                className="bg-white text-gray-900 rounded-2xl p-3 shadow-lg flex flex-col min-h-[140px] hover:shadow-xl transition-shadow"
              >
                <div className="flex-1 flex items-center justify-center mb-3">
                  <img
                    src={device.image}
                    alt={device.name}
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <div className="w-full">
                  <div className="font-semibold text-xs leading-tight mb-1 text-gray-800 line-clamp-2">
                    {device.name}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className=" text-sm text-gray-900">
                      x{device.count}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Cameras Section */}
          <div className="flex items-center mb-3">
            <span className="text-lg font-medium flex-1">Active Cameras</span>
            <span className="text-base text-gray-200 cursor-pointer hover:text-white transition-colors">
              View all <span className="text-lg">→</span>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {cameraData.map((camera, idx) => (
              <div
                key={idx}
                className="bg-white text-gray-900 rounded-2xl p-3 shadow-lg flex flex-col min-h-[140px] hover:shadow-xl transition-shadow"
              >
                <div className="flex-1 flex items-center justify-center mb-3">
                  <img
                    src={camera.image}
                    alt={camera.name}
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <div className="w-full">
                  <div className="font-semibold text-xs leading-tight mb-1 text-gray-800 line-clamp-2">
                    {camera.name}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className=" text-sm text-gray-900">
                      x{camera.count}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Exhibits Section */}
          <div className="flex items-center mb-3">
            <span className="text-lg font-medium flex-1">
              Exhibits on this floor
            </span>
            <span className="text-base text-gray-200 cursor-pointer hover:text-white transition-colors">
              View all <span className="text-lg">→</span>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {exhibitData.map((exhibit, idx) => (
              <div
                key={idx}
                className="bg-white text-gray-900 rounded-2xl p-3 shadow-lg flex flex-col min-h-[140px] hover:shadow-xl transition-shadow"
              >
                <div className="flex-1 flex items-center justify-center mb-3">
                  <img
                    src={exhibit.image}
                    alt={exhibit.name}
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <div className="w-full">
                  <div className="font-semibold text-xs leading-tight mb-1 text-gray-800 line-clamp-2">
                    {exhibit.name}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className=" text-sm text-gray-900">
                      x{exhibit.count}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
