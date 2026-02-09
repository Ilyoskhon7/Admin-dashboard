import React from "react";
import { Route, Routes } from "react-router";
import Dashboard from "./pages/dashboard";
import Messages from "./pages/messages";
import Settings from "./pages/settings";
import TableComponent from "./components/Table";
import MyMessages from "./components/MyMessages";
import MyProfile from "./components/MyProfile";

const RouterComp = () => {
  return (
    <div>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/messages" element={<MyMessages />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/table" element={<TableComponent />} />
        <Route path="/my-profile" element={<MyProfile />} />
      </Routes>
    </div>
  );
};

export default RouterComp;
