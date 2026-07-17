import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import HomeDashboard from "./components/HomeDashboard";
import SymptomChecker from "./components/SymptomChecker";
import LabReportAnalyzer from "./components/LabReportAnalyzer";
import HealthAssessment from "./components/HealthAssessment";
import { VitalsState } from "./types";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("dashboard");
  const [presetSymptom, setPresetSymptom] = useState<string | null>(null);
  const [presetReportId, setPresetReportId] = useState<string | null>(null);

  // Initialize unified health/tracker metrics state
  const [vitals, setVitals] = useState<VitalsState>(() => {
    const saved = localStorage.getItem("tap_health_vitals");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      waterIntake: 1.25,
      steps: 4500,
      sleepHours: 6.5,
      mood: "calm",
      weight: 72,
      heartRate: 72,
    };
  });

  // Sync vitals to localStorage
  useEffect(() => {
    localStorage.setItem("tap_health_vitals", JSON.stringify(vitals));
  }, [vitals]);

  // Action helper triggered from HomeDashboard preset buttons
  const handleSelectPresetSymptom = (symptom: string) => {
    setPresetSymptom(symptom);
    setCurrentTab("chat");
  };

  const handleSelectPresetReport = (reportId: string) => {
    setPresetReportId(reportId);
    setCurrentTab("analyzer");
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 flex flex-col font-sans antialiased selection:bg-emerald-100 selection:text-emerald-950 pb-16 md:pb-0 relative overflow-hidden">
      {/* Abstract Glassmorphism Background Mesh */}
      <div className="fixed inset-0 z-[-1] bg-slate-50 pointer-events-none">
        <motion.div 
          animate={{ 
            x: ["0%", "5%", "0%", "-5%", "0%"],
            y: ["0%", "10%", "5%", "-5%", "0%"],
            scale: [1, 1.05, 1, 0.95, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-300/30 blur-[120px]"
        />
        <motion.div 
          animate={{ 
            x: ["0%", "-10%", "0%", "10%", "0%"],
            y: ["0%", "-5%", "5%", "0%", "0%"],
            scale: [1, 0.9, 1.1, 1, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-teal-300/30 blur-[140px]"
        />
        <motion.div 
          animate={{ 
            x: ["0%", "10%", "-5%", "5%", "0%"],
            y: ["0%", "5%", "-10%", "0%", "0%"],
            scale: [1, 1.1, 0.9, 1.05, 1]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute top-[30%] right-[20%] w-[40vw] h-[40vw] rounded-full bg-cyan-300/20 blur-[100px]"
        />
      </div>

      {/* Navigation Header */}
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Content Area */}
      <main className="flex-grow mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8 md:py-10 z-10 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full"
          >
            {currentTab === "dashboard" && (
              <HomeDashboard 
                setCurrentTab={setCurrentTab}
                vitals={vitals}
                setVitals={setVitals}
                onSelectPresetSymptom={handleSelectPresetSymptom}
                onSelectPresetReport={handleSelectPresetReport}
              />
            )}

            {currentTab === "chat" && (
              <SymptomChecker 
                presetSymptom={presetSymptom} 
                clearPresetSymptom={() => setPresetSymptom(null)} 
              />
            )}

            {currentTab === "analyzer" && (
              <LabReportAnalyzer 
                presetReportId={presetReportId} 
                clearPresetReport={() => setPresetReportId(null)} 
              />
            )}

            {currentTab === "assessment" && (
              <HealthAssessment />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mini sticky clinical footer for desktop */}
      <footer className="hidden md:block py-6 border-t border-white/40 bg-white/30 backdrop-blur-md z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.15em] font-semibold text-slate-500">
          <div className="flex items-center space-x-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Tap Health AI Clinician Sandbox v2.0</span>
          </div>
          <div>
            <span>© 2026 Tap Health. Supported by medical-grade guidelines.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
