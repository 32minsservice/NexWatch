import React, { useState } from "react";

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
  onToggle: () => void;
}

interface DeviceSpecs {
  status: string;
  duration?: string;
  power: string;
  temperature?: string;
  rpm?: string;
  weight?: string;
  volume?: string;
}

interface Device {
  name: string;
  count: number;
  image: string;
  specs: DeviceSpecs;
}

interface DeviceCardProps {
  device: Device;
}

const deviceData = [
  {
    name: "MotoMotion Experience Recliner",
    count: 2,
    image: reclinerImg,
    specs: {
      status: "100%",
      duration: "4 h 52 m",
      power: "60 W",
      weight: "45 kg",
    },
  },
  {
    name: "Fogger900 Smoke Machine",
    count: 2,
    image: foggerImg,
    specs: {
      status: "99%",
      duration: "3 h 22 m",
      power: "200 W",
      temperature: "49%",
      weight: "4.6 kg",
    },
  },
  {
    name: "Christie DWU960ST Laser Projector",
    count: 1,
    image: projectorImg,
    specs: {
      status: "100%",
      duration: "16 h 15 m",
      power: "420 W",
      temperature: "60°C",
      rpm: "1300 RPM",
    },
  },
  {
    name: "JBL Control 52 Mount Satellite Loudspeaker",
    count: 4,
    image: jblImg,
    specs: {
      status: "100%",
      duration: "16 h 15 m",
      power: "50 W",
      volume: "100%",
      weight: "0.7 kg",
    },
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

const DeviceCard: React.FC<DeviceCardProps> = ({ device }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <>
      <style>{`
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>

      <div
        className="relative w-full h-[180px] cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div
          className={`absolute inset-0 w-full h-full transition-transform duration-500 transform-style-3d ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front of card */}
          <div className="absolute inset-0 w-full h-full backface-hidden bg-white text-gray-900 rounded-2xl p-3 shadow-lg flex flex-col hover:shadow-xl transition-shadow">
            <div className="flex-1 flex items-center justify-center mb-3">
              <img
                src={device.image}
                alt={device.name}
                className="w-20 h-20 object-contain"
              />
            </div>
            <div className="w-full">
              <div className="flex items-end justify-between">
                <div className="flex-1 pr-2">
                  <div className="font-semibold text-sm leading-tight text-gray-800 line-clamp-2">
                    {device.name}
                  </div>
                </div>
                <div className="text-sm text-gray-600 flex-shrink-0">
                  x{device.count}
                </div>
              </div>
            </div>
          </div>

          {/* Back of card */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-white text-gray-900 rounded-2xl p-3 shadow-lg flex flex-col hover:shadow-xl transition-shadow">
            {/* Header with status */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500 flex items-center justify-center">
                  <span className="text-[8px] text-white">♥</span>
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {device.specs.status}
                </span>
              </div>
            </div>

            {/* Specs with icons */}
            <div className="space-y-2 flex-1">
              {device.specs.duration && (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded flex items-center justify-center">
                    <span className="text-[8px] text-white">🕐</span>
                  </div>
                  <span className="text-xs text-gray-900">
                    {device.specs.duration}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded flex items-center justify-center">
                  <span className="text-[8px] text-white">⚡</span>
                </div>
                <span className="text-xs text-gray-900">
                  {device.specs.power}
                </span>
              </div>

              {device.specs.temperature && (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-400 rounded flex items-center justify-center">
                    <span className="text-[8px] text-white">🌡</span>
                  </div>
                  <span className="text-xs text-gray-900">
                    {device.specs.temperature}
                  </span>
                </div>
              )}

              {device.specs.rpm && (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-400 rounded flex items-center justify-center">
                    <span className="text-[8px] text-white">⚙</span>
                  </div>
                  <span className="text-xs text-gray-900">
                    {device.specs.rpm}
                  </span>
                </div>
              )}

              {device.specs.weight && (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-400 rounded flex items-center justify-center">
                    <span className="text-[8px] text-white">⚖</span>
                  </div>
                  <span className="text-xs text-gray-900">
                    {device.specs.weight}
                  </span>
                </div>
              )}

              {device.specs.volume && (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded flex items-center justify-center">
                    <span className="text-[8px] text-gray-900">🔊</span>
                  </div>
                  <span className="text-xs text-gray-900">
                    {device.specs.volume}
                  </span>
                </div>
              )}
            </div>

            {/* Footer with device name and icon */}
            <div className="flex items-center gap-2 mt-2">
              <div className=" items-center justify-center">
                <img
                  src={device.image}
                  alt={device.name}
                  className="w-7 h-7 object-contain opacity-80"
                />
              </div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-gray-900 line-clamp-2">
                  {device.name}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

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
                console.log("Collapse button clicked!");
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
              Everything in the Hall 4, 1<sup>st</sup> Floor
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
              <DeviceCard key={idx} device={device} />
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
                    <div className="text-sm text-gray-900">x{camera.count}</div>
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
                    <div className="text-sm text-gray-900">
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
