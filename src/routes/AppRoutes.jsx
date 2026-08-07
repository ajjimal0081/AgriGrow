import Home from '../pages/public/Home.jsx';
import Weather from '../pages/dashboard/Weather.jsx';
import Scan from '../pages/dashboard/Scan.jsx';
import Market from '../pages/dashboard/Market.jsx';
import Profile from '../pages/dashboard/Profile.jsx';
import XFarmAI from '../pages/dashboard/XFarmAI.jsx';
import { Routes, Route } from 'react-router-dom';

/**
 * AppRoutes — top-level route table for AgriGrow.
 * All routes are placeholders for now; real page components will
 * replace each <h1> in a later step without changing this structure.
 */

const PlaceholderPage = ({ name }) => <h1>{name}</h1>;

export default function AppRoutes() {
  console.log("AppRoutes Loaded");
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/weather" element={<Weather />} />
      <Route path="/scan" element={<Scan />} />
      <Route path="/market" element={<Market />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/ai" element={<XFarmAI />} />
      <Route path="*" element={<h1>ROUTES ARE WORKING</h1>} />
      <Route path="/soil" element={<PlaceholderPage name="Soil" />} />
      <Route path="/irrigation" element={<PlaceholderPage name="Irrigation" />} />
      <Route path="/settings" element={<PlaceholderPage name="Settings" />} />
    </Routes>
  );
}