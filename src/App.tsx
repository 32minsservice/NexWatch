import React, { useState } from "react";
import Header from "./components/Header";
import Floors from "./components/Floors";
import Sidebar from "./components/Sidebar";

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div>
      <div
        className="min-h-screen bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 w-full overflow-x-hidden hide-scrollbar  font-outfit"
        style={{ backgroundColor: "#ffffff" }}
      >
        <Header />
        <div
          style={{
            display: "flex",
            flex: 1,
            overflow: "hidden",
            padding: "0px 20px 20px 20px",
            gap: isSidebarOpen ? "20px" : "0px",
          }}
        >
          <Floors toggleSidebar={toggleSidebar} />
          <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
        </div>
      </div>
    </div>
  );
};

export default App;
