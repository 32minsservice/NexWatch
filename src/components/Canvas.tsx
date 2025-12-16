// src/components/Canvas.tsx
import React, { useState, useRef } from "react";
import FloorPlanImage from "../assets/Floor Plan1.png";
import reclinerIcon from "../assets/Floor/recliner.svg";
import projIcon from "../assets/Floor/proj.svg";
import ExitIcon from "../assets/Floor/exit.svg";
import EntryIcon from "../assets/Floor/entry.svg";
import ServiceDoor from "../assets/Floor/service door.svg";
import Circle from "../assets/Floor/circle.svg";
import Image4 from "../assets/Floor/4.png";
import ScreenImage from "../assets/Floor/screen.png";

interface CanvasProps {
  selectedDevice: string;
  onDeviceClick: () => void;
  zoomLevel: number;
  iconsVisible: boolean;
  isEditMode: boolean;
}

interface IconPosition {
  top: string;
  left: string;
}

interface IconData {
  id: string;
  src: string;
  position: IconPosition;
  type: string;
  rotation?: number;
}

interface CircleData extends IconData {
  name: string;
  description: string;
  displayImage: string;
}

// Popup component for circles
const CirclePopup: React.FC<{
  circle: CircleData;
  onClose: () => void;
  position: { x: number; y: number };
}> = ({ circle, onClose, position }) => {
  return (
    <div
      className="absolute bg-white rounded-lg border border-gray-300 p-3 min-w-[380px] max-w-[420px]"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: "translate(-50%, -100%)",
      }}
    >
      <div className="flex items-start gap-3">
        <div className="w-30 h-30 rounded-md overflow-hidden flex-shrink-0 bg-white border border-gray-200">
          <img
            src={circle.displayImage}
            alt={circle.name}
            className="w-full h-full object-contain"
            style={{
              backgroundColor: "white",
            }}
            onError={(e) => {
              console.log("Image failed to load:", circle.displayImage);
              e.currentTarget.style.backgroundColor = "#f3f4f6";
            }}
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-base text-gray-800 leading-tight">
            {circle.name}
          </h3>
          <p className="text-xs text-gray-600 mt-1 leading-relaxed whitespace-pre-line">
            {circle.description}
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-lg font-bold ml-1 flex-shrink-0"
        >
          ×
        </button>
      </div>
    </div>
  );
};

const Canvas: React.FC<CanvasProps> = ({
  selectedDevice,
  onDeviceClick,
  zoomLevel,
  iconsVisible,
  isEditMode,
}) => {
  const [icons, setIcons] = useState<IconData[]>([
    // Bottom row - left group (3 recliners)
    {
      id: "1",
      src: reclinerIcon,
      position: { top: "64%", left: "15%" },
      type: "Recliner",
    },
    {
      id: "2",
      src: reclinerIcon,
      position: { top: "64%", left: "18%" },
      type: "Recliner",
    },
    {
      id: "3",
      src: reclinerIcon,
      position: { top: "64%", left: "21%" },
      type: "Recliner",
    },

    // Bottom row - center-left group (3 recliners)
    {
      id: "4",
      src: reclinerIcon,
      position: { top: "64%", left: "30%" },
      type: "Recliner",
    },
    {
      id: "5",
      src: reclinerIcon,
      position: { top: "64%", left: "33%" },
      type: "Recliner",
    },
    {
      id: "6",
      src: reclinerIcon,
      position: { top: "64%", left: "36%" },
      type: "Recliner",
    },

    // Bottom row - center-right group (3 recliners)
    {
      id: "7",
      src: reclinerIcon,
      position: { top: "64%", left: "45%" },
      type: "Recliner",
    },
    {
      id: "8",
      src: reclinerIcon,
      position: { top: "64%", left: "48%" },
      type: "Recliner",
    },
    {
      id: "9",
      src: reclinerIcon,
      position: { top: "64%", left: "51%" },
      type: "Recliner",
    },

    // Bottom row - far right group (3 recliners)
    {
      id: "10",
      src: reclinerIcon,
      position: { top: "64%", left: "60%" },
      type: "Recliner",
    },
    {
      id: "11",
      src: reclinerIcon,
      position: { top: "64%", left: "63%" },
      type: "Recliner",
    },
    {
      id: "12",
      src: reclinerIcon,
      position: { top: "64%", left: "66%" },
      type: "Recliner",
    },

    // Top row - left group (3 recliners)
    {
      id: "13",
      src: reclinerIcon,
      position: { top: "56%", left: "15%" },
      type: "Recliner",
    },
    {
      id: "14",
      src: reclinerIcon,
      position: { top: "56%", left: "18%" },
      type: "Recliner",
    },
    {
      id: "15",
      src: reclinerIcon,
      position: { top: "56%", left: "21%" },
      type: "Recliner",
    },

    // Top row - center-left group (3 recliners)
    {
      id: "16",
      src: reclinerIcon,
      position: { top: "56%", left: "30%" },
      type: "Recliner",
    },
    {
      id: "17",
      src: reclinerIcon,
      position: { top: "56%", left: "33%" },
      type: "Recliner",
    },
    {
      id: "18",
      src: reclinerIcon,
      position: { top: "56%", left: "36%" },
      type: "Recliner",
    },

    // Top row - center-right group (3 recliners)
    {
      id: "19",
      src: reclinerIcon,
      position: { top: "56%", left: "45%" },
      type: "Recliner",
    },
    {
      id: "20",
      src: reclinerIcon,
      position: { top: "56%", left: "48%" },
      type: "Recliner",
    },
    {
      id: "21",
      src: reclinerIcon,
      position: { top: "56%", left: "51%" },
      type: "Recliner",
    },

    // Top row - far right group (3 recliners)
    {
      id: "22",
      src: reclinerIcon,
      position: { top: "56%", left: "60%" },
      type: "Recliner",
    },
    {
      id: "23",
      src: reclinerIcon,
      position: { top: "56%", left: "63%" },
      type: "Recliner",
    },
    {
      id: "24",
      src: reclinerIcon,
      position: { top: "56%", left: "66%" },
      type: "Recliner",
    },

    // Projectors - positioned above the recliners
    {
      id: "25",
      src: projIcon,
      position: { top: "49%", left: "31%" },
      type: "Projector",
    },
    {
      id: "26",
      src: projIcon,
      position: { top: "49%", left: "41%" },
      type: "Projector",
    },
    {
      id: "27",
      src: projIcon,
      position: { top: "49%", left: "51%" },
      type: "Projector",
    },
    {
      id: "28",
      src: projIcon,
      position: { top: "49%", left: "54.5%" },
      type: "Projector",
      rotation: 45,
    },
    {
      id: "29",
      src: projIcon,
      position: { top: "56%", left: "26%" },
      type: "Projector",
      rotation: 270,
    },
    {
      id: "30",
      src: projIcon,
      position: { top: "56%", left: "55%" },
      type: "Projector",
      rotation: 90,
    },
    {
      id: "31",
      src: projIcon,
      position: { top: "49%", left: "27.5%" },
      type: "Projector",
      rotation: 315,
    },
    {
      id: "32",
      src: ExitIcon,
      position: { top: "96%", left: "10%" },
      type: "Exit",
    },
    {
      id: "33",
      src: ServiceDoor,
      position: { top: "96%", left: "41%" },
      type: "Service Door",
    },
    {
      id: "34",
      src: EntryIcon,
      position: { top: "96%", left: "72%" },
      type: "Entry",
    },
  ]);

  const [circles, setCircles] = useState<CircleData[]>([
    {
      id: "circle-4",
      src: Circle,
      position: { top: "19%", left: "40%" },
      type: "Circle",
      name: "An alliance is formed between the new friends",
      description: "Kom Kafiro Sangranatay\n\nScreen Visibility",
      displayImage: Image4,
    },
  ]);

  const [draggedIcon, setDraggedIcon] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activePopup, setActivePopup] = useState<string | null>(null);
  const [popupPosition, setPopupPosition] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter icons based on selected device (excluding circles)
  const filteredIcons =
    selectedDevice === "All Devices"
      ? icons
      : icons.filter((icon) => icon.type === selectedDevice);

  // Filter circles based on selected device
  const filteredCircles =
    selectedDevice === "All Devices" || selectedDevice === "Circle"
      ? circles
      : [];

  const handleMouseDown = (e: React.MouseEvent, iconId: string) => {
    if (!isEditMode) return;

    e.preventDefault();
    setDraggedIcon(iconId);
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggedIcon || !containerRef.current || !isEditMode || !isDragging)
      return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Ensure the icon stays within bounds
    const boundedX = Math.max(0, Math.min(95, x));
    const boundedY = Math.max(0, Math.min(95, y));

    // Update regular icons
    setIcons((prev) =>
      prev.map((icon) =>
        icon.id === draggedIcon
          ? { ...icon, position: { left: `${boundedX}%`, top: `${boundedY}%` } }
          : icon
      )
    );

    // Update circle icons
    setCircles((prev) =>
      prev.map((circle) =>
        circle.id === draggedIcon
          ? {
              ...circle,
              position: { left: `${boundedX}%`, top: `${boundedY}%` },
            }
          : circle
      )
    );
  };

  const handleMouseUp = () => {
    setDraggedIcon(null);
    setIsDragging(false);
  };

  const handleIconClick = (_e: React.MouseEvent) => {
    // Only trigger device click if not in edit mode and not dragging
    if (!isEditMode && !isDragging) {
      onDeviceClick();
    }
  };

  const handleCircleClick = (e: React.MouseEvent, circleId: string) => {
    if (isEditMode || isDragging) return;

    e.stopPropagation();

    // Calculate popup position
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setPopupPosition({ x, y });
    }

    setActivePopup(activePopup === circleId ? null : circleId);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  return (
    <div className="relative w-full h-full flex justify-center items-center">
      <div
        ref={containerRef}
        className="relative inline-block select-none"
        style={{
          transform: `scale(${zoomLevel})`,
          transformOrigin: "center",
          transition: "transform 0.3s ease",
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={closePopup}
      >
        <img
          src={FloorPlanImage}
          alt="Floor Plan"
          className="w-[886px] h-[740px] rounded-lg block"
          draggable={false}
        />
        <img
          src={ScreenImage}
          alt="Screen Visibility"
          style={{
            position: "absolute",
            top: "28%",
            left: "36%",
            width: "auto",
            height: "auto",
            opacity: 0.7,
            pointerEvents: "none",
            userSelect: "none",
          }}
          draggable={false}
        />
        {/* Regular device icons */}
        {iconsVisible &&
          filteredIcons.map((icon) => (
            <img
              key={icon.id}
              src={icon.src}
              alt={`${icon.type} Icon`}
              className={`absolute transition-transform duration-200 hover:scale-110 ${
                draggedIcon === icon.id ? "scale-125 z-50" : ""
              } ${
                isEditMode
                  ? "cursor-move border border-dashed border-blue-400"
                  : "cursor-pointer"
              }`}
              style={{
                top: icon.position.top,
                left: icon.position.left,
                userSelect: "none",
                width: "22px",
                height: "22px",
                transform: icon.rotation
                  ? `rotate(${icon.rotation}deg)`
                  : undefined,
              }}
              onMouseDown={(e) => handleMouseDown(e, icon.id)}
              onClick={handleIconClick}
              title={isEditMode ? `Drag to move ${icon.type}` : icon.type}
              draggable={false}
            />
          ))}

        {/* Circle icons */}
        {iconsVisible &&
          filteredCircles.map((circle) => (
            <img
              key={circle.id}
              src={circle.src}
              alt={`${circle.type} Icon`}
              className={`absolute transition-transform duration-200 hover:scale-110 ${
                draggedIcon === circle.id ? "scale-125 z-50" : ""
              } ${
                isEditMode
                  ? "cursor-move border border-dashed border-blue-400"
                  : "cursor-pointer hover:ring-2 hover:ring-blue-400 hover:ring-opacity-50 rounded-full"
              }`}
              style={{
                top: circle.position.top,
                left: circle.position.left,
                userSelect: "none",
                width: "22px",
                height: "22px",
              }}
              onMouseDown={(e) => handleMouseDown(e, circle.id)}
              onClick={(e) =>
                isEditMode
                  ? handleIconClick(e)
                  : handleCircleClick(e, circle.id)
              }
              title={isEditMode ? `Drag to move ${circle.type}` : circle.name}
              draggable={false}
            />
          ))}

        {/* Popup for active circle */}
        {activePopup && (
          <CirclePopup
            circle={circles.find((c) => c.id === activePopup)!}
            onClose={closePopup}
            position={popupPosition}
          />
        )}
      </div>
    </div>
  );
};

export default Canvas;
