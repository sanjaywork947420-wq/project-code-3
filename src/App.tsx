import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { ColorPalette } from "./CustomComponents/ColorPalette";
import { colors } from "./assets/ColorsObject";
import Home from "./CustomComponents/Home";
import Sample1 from "./CustomComponents/Sample1";
import LandingSample from "./CustomComponents/LandingSample";
import SignupForm from "./CustomComponents/Form/SignupForm";
import PasswordResetForm from "./CustomComponents/Form/PasswordResetForm";

import styles from "./CustomComponents/css styles/NavbarStyles.module.css"



// Flatten nested colors to key-value pairs for CSS variables
const flattenColors = Object.entries(colors).reduce((acc, [category, group]) => {
  Object.entries(group).forEach(([name, value]) => {
    acc[name] = value;
  });
  return acc;
}, {} as Record<string, string>);





export default function App() {
  // Generate CSS variable string
  const cssVars = Object.entries(flattenColors)
    .map(([name, value]) => `--color-${name}: ${value};`)
    .join("\n");

  return (
    <>
      {/* Inject CSS variables globally */}
      <style>{`:root { ${cssVars} }`}</style>

      <div className="flex justify-center h-[100vh] items-center flex-col ">
        {/* Navigation */}
        <nav className="mb-6 space-x-4 p-6 fixed h-[50px] top-[0] bg-brand-primary-dark w-[100%] flex items-center ">
          <Link to="/" className={`${styles.navbarlink}`} >
            Home
          </Link>
          <Link to="/colors" className={`${styles.navbarlink}`}>
            Color Palette
          </Link>
          <Link to="/landing"className={`${styles.navbarlink}`}>Landing page</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
            <Home/>
            }
          />

           <Route
            path="/signup"
            element={
            <Sample1/>
            }
          />

          <Route
            path="/landing"
            element={
            <LandingSample/>
            }
          />

          <Route
            path="/forgot-password"
            element={
            <PasswordResetForm/>
            }
          />


          <Route path="/colors" element={<ColorPalette />} />
        </Routes>
      </div>
    </>
  );
}
