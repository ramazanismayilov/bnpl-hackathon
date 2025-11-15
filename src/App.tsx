import React, { useState } from "react";
import Header from "./layouts/Header";
import Hero from "./pages/Hero";
import HowItWorks from "./pages/HowItWorks";
import Benefits from "./pages/Benefits";
import Gamification from "./pages/Gamification";
import Insights from "./pages/Insights";
import CTASection from "./pages/CallToAction";
import Footer from "./layouts/Footer";
import LoginModal from "./components/LoginModal";
import CreditCheckModal from "./components/CreditCheckModal";

const App: React.FC = () => {
  const [isModalOpenForBuyCredit, setIsModalOpenForBuyCredit] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notifications, setNotifications] = useState(2);

  const scrollToSection = (id: any) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isLoggedIn={isLoggedIn}
        userLevel="Silver"
        notifications={notifications}
        setIsModalOpen={setIsModalOpen}
      />

      <main id="home">
        <Hero setIsModalOpen={setIsModalOpen} scrollToSection={scrollToSection} />

        <HowItWorks />
        <Benefits />
        <Gamification />
        <Insights />

        {/*  ✔ CREDIT MODAL PROP correct */}
        <CTASection setIsCreditModalOpen={setIsModalOpenForBuyCredit} />
      </main>

      <Footer />

      {/* LOGIN MODAL */}
      <LoginModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        handleLogin={handleLogin}
      />

      {/* CREDIT CHECK MODAL */}
      <CreditCheckModal
        isOpen={isModalOpenForBuyCredit}
        setIsOpen={setIsModalOpenForBuyCredit}
      />
    </div>
  );
};

export default App;
