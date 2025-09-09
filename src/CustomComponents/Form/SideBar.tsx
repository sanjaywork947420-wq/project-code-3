import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Settings,
  User,
  ChevronDown,
  Laptop,
  Database,
  Bell,
  FileText,
  BarChart2,
  Wrench,
  BookOpen,
  Code,
  Network,
} from "lucide-react";

// Sidebar Component (Laptop/Desktop Oriented)
export const SideBar = () => {
  const [open, setOpen] = useState(true);

  const menuItems = [
    { name: "Dashboard", icon: <Home />, link: "/" },
    { name: "Profile", icon: <User />, link: "#" },
    { name: "Assets", icon: <Database />, link: "#" },
    { name: "Complaints", icon: <Wrench />, link: "#" },
    { name: "Tasks", icon: <Laptop />, link: "#" },
    { name: "Reports", icon: <BarChart2 />, link: "#" },
    { name: "Knowledge Base", icon: <BookOpen />, link: "#" },
    { name: "Notifications", icon: <Bell />, link: "#" },
    { name: "Admin Panel", icon: <Settings />, link: "#" },
    { name: "Developer", icon: <Code />, link: "#" },
    { name: "Network Monitoring", icon: <Network />, link: "#" },
  ];

  return (
    <motion.div
      animate={{ width: open ? 260 : 70 }}
      className="hidden md:flex h-screen bg-gray-900 text-white flex-col shadow-xl"
    >
      <div className="flex items-center justify-between p-4">
        <h1 className={`text-lg font-bold transition-opacity ${open ? "opacity-100" : "opacity-0 hidden"}`}>
          IT Portal
        </h1>
        <button onClick={() => setOpen(!open)} className="p-2 rounded-full hover:bg-gray-800">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <nav className="flex flex-col gap-2 mt-4">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="flex items-center gap-4 p-3 mx-2 rounded-xl hover:bg-gray-800 transition"
          >
            {item.icon}
            <span className={`${!open && "hidden"}`}>{item.name}</span>
          </a>
        ))}
      </nav>
    </motion.div>
  );
};
