// src/components/Floors.tsx

import React, { useState } from "react";
import Canvas from "./Canvas";
import survCamIcon from "../assets/Floor/surv cam.svg";
import speakerIcon from "../assets/Floor/speaker.svg";
import projIcon from "../assets/Floor/proj.svg";
import medCabinetIcon from "../assets/Floor/med cabinet.svg";
import fireExitIcon from "../assets/Floor/fire-exit.svg";
import smokeMachineIcon from "../assets/Floor/smoke machine.svg";
import reclinerIcon from "../assets/Floor/recliner.svg";
import doorStatusIcon from "../assets/Floor/door status.svg";
import wcIcon from "../assets/Floor/WC.svg";
import domeCamIcon from "../assets/Floor/dome cam.svg";
import eye from "../assets/eye.svg";
import zoomin from "../assets/zoomin.svg";
import zoomout from "../assets/zoomout.svg";
import legend from "../assets/legend.svg";
import RightArrow from "../assets/rightarrow.svg";

interface MainProps {
  toggleSidebar: () => void;
}

const Main: React.FC<MainProps> = ({ toggleSidebar }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState("All Devices");
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [iconsVisible, setIconsVisible] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);

  const deviceOptions = [
    "All Devices",
    "Surv. Camera",
    "360 Camera",
    "Recliner",
    "Projector",
    "Speaker",
    "Smoke Machine",
  ];

  const legendItems = [
    { icon: wcIcon, label: "Restroom" },
    { icon: survCamIcon, label: "Surv. Camera" },
    { icon: domeCamIcon, label: "360 Camera" },
    { icon: reclinerIcon, label: "Recliner" },
    { icon: projIcon, label: "Projector" },
    { icon: speakerIcon, label: "Speaker" },
    { icon: smokeMachineIcon, label: "Smoke Machine" },
    { icon: medCabinetIcon, label: "Med Kit" },
    { icon: fireExitIcon, label: "Exit" },
    { icon: doorStatusIcon, label: "Security Door" },
    { icon: fireExitIcon, label: "Emergency Exit" },
  ];

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.2, 0.5));
  };

  const toggleIconsVisibility = () => {
    setIconsVisible((prev) => !prev);
  };

  const toggleEditMode = () => {
    setIsEditMode((prev) => !prev);
  };

  return (
    <main className="flex-1 overflow-hidden flex flex-col">
      <div className="flex-1 w-full overflow-hidden">
        <div className="bg-[#E5E5E5] rounded-2xl p-5 m-0 w-full h-full flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center">
              <img
                src={RightArrow}
                alt="Back Arrow"
                className="w-4 h-4 opacity-70 mr-4 cursor-pointer"
              />
              <div className="bg-white px-3 py-2 rounded-lg text-base font-semibold mr-4">
                H4
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-800 mb-0.5">
                  Kishkindha Kanda
                </div>
                <div className="text-sm text-gray-500">
                  1st Floor, Ramayana Experience Center
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Edit Mode Toggle Button */}
              <button
                onClick={toggleEditMode}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 font-medium text-sm ${
                  isEditMode
                    ? "bg-orange-500 border-orange-500 text-white hover:bg-orange-600 hover:border-orange-600"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                }`}
                title={isEditMode ? "Exit Edit Mode" : "Enter Edit Mode"}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isEditMode ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  )}
                </svg>
                <span>{isEditMode ? "Done" : "Edit"}</span>
              </button>

              {/* Device Dropdown */}
              <div className="relative">
                <div
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center justify-between bg-white border-2 border-gray-200 rounded-lg px-4 py-2 min-w-[150px] cursor-pointer text-sm font-medium text-gray-800"
                >
                  <span>{selectedDevice}</span>
                  <svg
                    className={`w-4 h-4 text-gray-500 transition-transform duration-200 ml-2 ${
                      isDropdownOpen ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>

                {isDropdownOpen && (
                  <div className="absolute top-full right-0 bg-white border-2 border-gray-200 rounded-lg mt-1 min-w-[150px] z-50">
                    {deviceOptions.map((device, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          setSelectedDevice(device);
                          setIsDropdownOpen(false);
                        }}
                        className={`px-4 py-2.5 cursor-pointer text-sm text-gray-800 hover:bg-gray-50 ${
                          selectedDevice === device ? "bg-gray-50" : ""
                        } ${
                          index < deviceOptions.length - 1
                            ? "border-b border-gray-200"
                            : ""
                        }`}
                      >
                        {device}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 flex justify-center items-center min-h-[450px] overflow-hidden">
            <Canvas
              selectedDevice={selectedDevice}
              onDeviceClick={toggleSidebar}
              zoomLevel={zoomLevel}
              iconsVisible={iconsVisible}
              isEditMode={isEditMode}
            />
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center mt-5 px-4 py-3 rounded-lg">
            <div className="text-sm text-gray-300 font-medium">
              Powered by 32Mins
            </div>

            <div className="flex items-center gap-4">
              {/* Eye Button */}
              <button
                onClick={toggleIconsVisibility}
                className={`p-2 rounded-full transition-colors ${
                  iconsVisible
                    ? "bg-gray-100 hover:bg-gray-200"
                    : "bg-gray-300 hover:bg-gray-200"
                }`}
                title={iconsVisible ? "Hide Icons" : "Show Icons"}
              >
                <img
                  src={eye}
                  alt="Toggle Icons"
                  className={`w-4 h-4 transition-opacity ${
                    iconsVisible ? "opacity-70" : "opacity-40"
                  }`}
                />
              </button>

              {/* Zoom Out Button */}
              <button
                onClick={handleZoomOut}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
                title="Zoom Out"
                disabled={zoomLevel <= 0.5}
              >
                <img
                  src={zoomout}
                  alt="Zoom Out"
                  className="w-4 h-4 opacity-70"
                />
              </button>

              {/* Zoom Level Display */}
              <div className="text-sm text-gray-600 font-medium px-2">
                {Math.round(zoomLevel * 100)}%
              </div>

              {/* Zoom In Button */}
              <button
                onClick={handleZoomIn}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
                title="Zoom In"
                disabled={zoomLevel >= 3}
              >
                <img
                  src={zoomin}
                  alt="Zoom In"
                  className="w-4 h-4 opacity-70"
                />
              </button>

              {/* Legend Button */}
              <div className="relative">
                <button
                  onClick={() => setIsLegendOpen(!isLegendOpen)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <img
                    src={legend}
                    alt="Legend"
                    className="w-5 h-5 opacity-70"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    View Legend
                  </span>
                  <svg
                    className={`w-4 h-4 text-gray-500 transition-transform ${
                      isLegendOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Legend Dropdown */}
                {isLegendOpen && (
                  <div className="absolute bottom-full right-0 mb-2 w-64 bg-white border border-gray-300 rounded-lg z-50 max-h-80 overflow-y-auto shadow-lg">
                    <div className="p-3">
                      <h3 className="text-sm font-semibold text-gray-800 mb-3">
                        Legend
                      </h3>
                      <div className="flex flex-col gap-2">
                        {legendItems.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 py-1"
                          >
                            <img
                              src={item.icon}
                              alt={item.label}
                              className="w-5 h-5 flex-shrink-0"
                            />
                            <span className="text-sm text-gray-700 font-medium">
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Main;
