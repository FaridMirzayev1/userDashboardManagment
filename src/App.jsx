import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import UserPage from "./pages/UserPage";
import SingleUserPage from "./pages/SingleUserPage";
import StatisticPage from "./pages/StatisticPage";
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/users" replace />} />
        <Route path="/users" element={<UserPage />} />
        <Route path="/users/:id" element={<SingleUserPage />} />
        <Route path="/statistics" element={<StatisticPage />} />
      </Route>
    </Routes>
  );
}

export default App;
