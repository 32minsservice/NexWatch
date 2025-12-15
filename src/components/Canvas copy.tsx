// src/components/Canvas.tsx
import React, { useState, useRef } from "react";
import FloorPlanImage from "../assets/Floor Plan1.png";
// import survCamIcon from "../assets/Floor/surv cam.svg";
// import speakerIcon from "../assets/Floor/speaker.svg";
// import projIcon from "../assets/Floor/proj.svg";
// import medCabinetIcon from "../assets/Floor/med cabinet.svg";
// import fireExitIcon from "../assets/Floor/fire-exit.svg";
// import smokeMachineIcon from "../assets/Floor/smoke machine.svg";
import reclinerIcon from "../assets/Floor/recliner.svg";
// import doorStatusIcon from "../assets/Floor/door status.svg";
// import doorStatusIcon2 from "../assets/Floor/door status2.svg";
// import wcIcon from "../assets/Floor/WC.svg";
// import domeCamIcon from "../assets/Floor/dome cam.svg";
// import ExitIcon from "../assets/Floor/exit.svg";
// import Extinguisher from "../assets/Floor/extinguisher.svg";
import Circle from "../assets/Floor/circle.svg";
// import Image1 from "../assets/Floor/1.png";
// import Image2 from "../assets/Floor/2.png";
// import Image3 from "../assets/Floor/3.png";
import Image4 from "../assets/Floor/4.png";
// import Image5 from "../assets/Floor/5.png";
// import Image6 from "../assets/Floor/6.png";
// import Image7 from "../assets/Floor/7.png";
// import Image8 from "../assets/Floor/8.png";
// import Image9 from "../assets/Floor/9.png";
// import Image10 from "../assets/Floor/10.png";
// import Image11 from "../assets/Floor/11.png";
// import Image12 from "../assets/Floor/12.png";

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
      className="absolute  bg-white rounded-lg  border border-gray-300 p-3 min-w-[380px] max-w-[420px]"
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
          <p className="text-xs text-gray-600 mt-1 leading-relaxed">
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
    // Surveillance Cameras - top center area
    // {
    //   id: "1",
    //   src: survCamIcon,
    //   position: { top: "8%", left: "44%" },
    //   type: "Surv. Camera",
    // },
    // {
    //   id: "2",
    //   src: survCamIcon,
    //   position: { top: "8%", left: "52%" },
    //   type: "Surv. Camera",
    // },

    // // Speakers - distributed around the room
    // {
    //   id: "3",
    //   src: speakerIcon,
    //   position: { top: "87%", left: "13%" },
    //   type: "Speaker",
    // },
    // {
    //   id: "3a",
    //   src: speakerIcon,
    //   position: { top: "8%", left: "83%" },
    //   type: "Speaker",
    // },
    // {
    //   id: "3b",
    //   src: speakerIcon,
    //   position: { top: "51%", left: "88%" },
    //   type: "Speaker",
    // },

    // Recliners - seating area
    {
      id: "4",
      src: reclinerIcon,
      position: { top: "76%", left: "23%" },
      type: "Recliner",
    },
    {
      id: "16",
      src: reclinerIcon,
      position: { top: "76%", left: "32%" },
      type: "Recliner",
    },

    // Smoke Machines
    // {
    //   id: "5",
    //   src: smokeMachineIcon,
    //   position: { top: "42%", left: "88%" },
    //   type: "Smoke Machine",
    // },
    // {
    //   id: "5a",
    //   src: smokeMachineIcon,
    //   position: { top: "42%", left: "66%" },
    //   type: "Smoke Machine",
    // },

    // // Projector
    // {
    //   id: "6",
    //   src: projIcon,
    //   position: { top: "70%", left: "28%" },
    //   type: "Projector",
    // },

    // // Medical Kit - central area
    // {
    //   id: "7",
    //   src: medCabinetIcon,
    //   position: { top: "37%", left: "47%" },
    //   type: "Med Kit",
    // },

    // // Fire Exit - top right
    // {
    //   id: "8",
    //   src: fireExitIcon,
    //   position: { top: "0%", left: "75%" },
    //   type: "Exit",
    // },

    // // Security Door - top area
    // {
    //   id: "10",
    //   src: doorStatusIcon,
    //   position: { top: "0%", left: "68%" },
    //   type: "Security Door",
    // },

    // // Restroom
    // {
    //   id: "11",
    //   src: wcIcon,
    //   position: { top: "72%", left: "60%" },
    //   type: "Restroom",
    // },

    // // 360 Cameras - corners
    // {
    //   id: "12",
    //   src: domeCamIcon,
    //   position: { top: "8%", left: "8%" },
    //   type: "360 Camera",
    // },
    // {
    //   id: "13",
    //   src: domeCamIcon,
    //   position: { top: "8%", left: "88%" },
    //   type: "360 Camera",
    // },
    // {
    //   id: "14",
    //   src: domeCamIcon,
    //   position: { top: "87%", left: "8%" },
    //   type: "360 Camera",
    // },
    // {
    //   id: "15",
    //   src: domeCamIcon,
    //   position: { top: "87%", left: "88%" },
    //   type: "360 Camera",
    // },

    // {
    //   id: "17",
    //   src: ExitIcon,
    //   position: { top: "45%", left: "0%" },
    //   type: "Exit",
    // },

    // {
    //   id: "18",
    //   src: Extinguisher,
    //   position: { top: "67%", left: "51%" },
    //   type: "Extinguisher",
    // },

    // {
    //   id: "19",
    //   src: doorStatusIcon2,
    //   position: { top: "52%", left: "0%" },
    //   type: "Door Status",
    // },
  ]);

  // Corrected Circle Positions for Expanded Canvas
  const [circles, setCircles] = useState<CircleData[]>([
    // {
    //   id: "circle-1",
    //   src: Circle,
    //   position: { top: "8%", left: "26%" },
    //   type: "Circle",
    //   name: "Lord Rama's Hand-made Engraved Composite Bow",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image1,
    // },
    // {
    //   id: "circle-2",
    //   src: Circle,
    //   position: { top: "19%", left: "8%" },
    //   type: "Circle",
    //   name: "Bronze Statue of Lord Rama aiming at Vaali",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image2,
    // },
    // {
    //   id: "circle-3",
    //   src: Circle,
    //   position: { top: "38%", left: "8%" },
    //   type: "Circle",
    //   name: "Lord Rama' & Laskhmana meet Lord Hanuman",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image3,
    // },
    {
      id: "circle-4",
      src: Circle,
      position: { top: "19%", left: "44%" },
      type: "Circle",
      name: "An alliance is formed between the new friends",
      description:
        "A two to three line explanation or description about the item that has been put on display.",
      displayImage: Image4,
    },
    // {
    //   id: "circle-5",
    //   src: Circle,
    //   position: { top: "19%", left: "52%" },
    //   type: "Circle",
    //   name: "Sugriva's Coronation, All hail King Sugriva! ",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image5,
    // },
    // {
    //   id: "circle-6",
    //   src: Circle,
    //   position: { top: "87%", left: "26%" },
    //   type: "Circle",
    //   name: "The battle between Vaali and Sugriva, Lord Rama",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image6,
    // },
    // {
    //   id: "circle-7",
    //   src: Circle,
    //   position: { top: "22%", left: "88%" },
    //   type: "Circle",
    //   name: "Royal Scepter and Ceremonial Armor",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image7,
    // },
    // {
    //   id: "circle-8",
    //   src: Circle,
    //   position: { top: "42%", left: "77%" },
    //   type: "Circle",
    //   name: "The Valmiki Ramayana reading by Mr. Bharathan",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image8,
    // },
    // {
    //   id: "circle-9",
    //   src: Circle,
    //   position: { top: "51%", left: "77%" },
    //   type: "Circle",
    //   name: "Panchaloga Statue of Lord Hanuman",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image9,
    // },
    // {
    //   id: "circle-10",
    //   src: Circle,
    //   position: { top: "64%", left: "8%" },
    //   type: "Circle",
    //   name: "Jambhavaan makes Hanuman realise his strength",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image10,
    // },
    // {
    //   id: "circle-11",
    //   src: Circle,
    //   position: { top: "68%", left: "88%" },
    //   type: "Circle",
    //   name: "Audio Journey: Lord Hanuman vs Surasa",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image11,
    // },
    // {
    //   id: "circle-12",
    //   src: Circle,
    //   position: { top: "87%", left: "77%" },
    //   type: "Circle",
    //   name: "Lord Hanuman reaches Raavana's Lanka",
    //   description:
    //     "A two to three line explanation or description about the item that has been put on display.",
    //   displayImage: Image12,
    // },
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

  const handleMouseDown = (
    e: React.MouseEvent,
    iconId: string,
    _isCircle = false
  ) => {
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
        onClick={closePopup} // Close popup when clicking on canvas
      >
        <img
          src={FloorPlanImage}
          alt="Floor Plan"
          className="w-[586px] h-[540px] rounded-lg block"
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
              onMouseDown={(e) => handleMouseDown(e, circle.id, true)}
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
