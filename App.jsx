import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";

import Home from "./pages/Home";

import Lawyers from "./pages/Lawyers";

import Customers from "./pages/Customers";

import Profile from "./pages/Profile";

import Subscription from "./pages/Subscription";

import Donation from "./pages/Donation";

import Chat from "./pages/Chat";

import LawyerSignup from "./pages/LawyerSignup";

import CustomerSignup from "./pages/CustomerSignup";

import AiAnalysis from "./pages/AiAnalysis";

import FloatingAI from "./components/FloatingAI";

function App() {

  return (

    <BrowserRouter>

      {/* ROUTES */}

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* SIGNUP */}

        <Route
          path="/lawyer-signup"
          element={<LawyerSignup />}
        />

        <Route
          path="/customer-signup"
          element={<CustomerSignup />}
        />

        {/* MAIN PAGES */}

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/lawyers"
          element={<Lawyers />}
        />

        <Route
          path="/customers"
          element={<Customers />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/subscription"
          element={<Subscription />}
        />

        <Route
          path="/donation"
          element={<Donation />}
        />

        <Route
          path="/chat"
          element={<Chat />}
        />

        {/* AI ANALYSIS */}

        <Route
          path="/ai-analysis"
          element={<AiAnalysis />}
        />

      </Routes>

      {/* FLOATING AI */}

      <FloatingAI />

    </BrowserRouter>

  );
}

export default App;