import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Sparkles, 
  BrainCircuit, 
  FileText, 
  Activity, 
  ArrowRight, 
  Flame, 
  Clock, 
  CheckCircle2, 
  ShieldAlert, 
  Stethoscope,
  Heart,
  Frown,
  AlertCircle,
  HeartPulse,
  Droplet,
  Apple
} from "lucide-react";
import VitalsWidget from "./VitalsWidget";
import { VitalsState } from "../types";

interface HomeDashboardProps {
  setCurrentTab: (tab: string) => void;
  vitals: VitalsState;
  setVitals: React.Dispatch<React.SetStateAction<VitalsState>>;
  onSelectPresetSymptom?: (symptom: string) => void;
  onSelectPresetReport?: (reportId: string) => void;
}

export default function HomeDashboard({ 
  setCurrentTab, 
  vitals, 
  setVitals,
  onSelectPresetSymptom,
  onSelectPresetReport
}: HomeDashboardProps) {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const symptomPresets = [
    { text: "Persistent headache & fatigue", icon: Frown, iconColor: "text-amber-500" },
    { text: "Stomach bloating after meals", icon: AlertCircle, iconColor: "text-rose-500" },
    { text: "Mild chest tightness when climbing stairs", icon: HeartPulse, iconColor: "text-red-500" },
  ];

  const reportPresets = [
    { id: "cbc_anemia", name: "Anemia Signs", label: "Low Hemoglobin / RBC", icon: Droplet, iconColor: "text-red-500" },
    { id: "lipid_cardio", name: "High Cholesterol", label: "High LDL & Total Lipids", icon: Apple, iconColor: "text-emerald-600" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 animate-fade-in" 
      id="home-dashboard"
    >
      {/* Top Banner & Greeting */}
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-700 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/5 blur-xl"></div>
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-white/5 blur-2xl"></div>

        <div className="relative flex flex-col justify-between md:flex-row md:items-center gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 rounded-full bg-white/10 border border-white/20 px-3 py-1.5 text-xs font-semibold text-emerald-50 uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 fill-white/10 text-white" />
              <span>Your AI Family Doctor v2.0</span>
            </div>
            <h1 className="font-sans text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
              Understand your health <br />
              <span className="bg-gradient-to-r from-teal-200 to-emerald-100 bg-clip-text text-transparent">in a single tap.</span>
            </h1>
            <p className="max-w-xl text-sm text-emerald-50/90 leading-relaxed font-medium">
              Multilingual symptom checker, instantaneous medical report decoder, and automated metabolic health assessor. Supported by Gemini AI.
            </p>
          </div>

          {/* Clinical Real-time Status Card */}
          <div className="flex flex-col items-end rounded-2xl bg-white/10 p-4 border border-white/20 backdrop-blur-md shrink-0 self-start md:self-auto shadow-lg">
            <div className="flex items-center space-x-1.5 text-emerald-100 text-xs font-bold uppercase tracking-wider mb-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
              <span>Secure Gateway Live</span>
            </div>
            <div className="font-mono text-xl font-black text-white tracking-widest bg-white/10 px-3.5 py-1.5 rounded-lg border border-white/10">
              {timeStr || <Clock className="h-5 w-5 animate-spin" />}
            </div>
            <span className="text-[10px] text-emerald-200/70 mt-1 font-semibold">Continuous Bio-Sync UTC</span>
          </div>
        </div>
      </motion.div>

      {/* Main Grid: Bento Action Cards & Lifestyle Tracker */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Bento Column 1 & 2 */}
        <div className="lg:col-span-2 space-y-8">
          <motion.h2 variants={itemVariants} className="font-sans text-xl font-semibold text-slate-900 tracking-tight flex items-center space-x-2.5">
            <Stethoscope className="h-5 w-5 text-emerald-600" />
            <span>AI Diagnostics & Tools</span>
          </motion.h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Bento Card: AI Symptom Checker */}
            <motion.div 
              variants={itemVariants}
              onClick={() => setCurrentTab("chat")}
              className="group cursor-pointer rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] transition-all duration-300 hover:scale-[1.02] hover:border-white/70 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100">
                <BrainCircuit className="h-6 w-6" />
              </div>
              <h3 className="font-sans text-lg font-bold text-slate-800 transition-colors group-hover:text-emerald-600">
                Symptom Triage Chat
              </h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Describe pains, discomforts, or wellness concerns. Get deep clinical differentials and emergency advice.
              </p>
              
              {/* Quick Preset Prompts */}
              <div className="mt-5 space-y-1.5" onClick={(e) => e.stopPropagation()}>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Interactive Simulations:</span>
                {symptomPresets.map((preset, index) => {
                  const PresetIcon = preset.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        if (onSelectPresetSymptom) {
                          onSelectPresetSymptom(preset.text);
                        }
                        setCurrentTab("chat");
                      }}
                      className="flex w-full items-center space-x-2.5 rounded-xl bg-white/30 border border-white/40 backdrop-blur-sm p-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-white/50 hover:border-white/60 hover:text-emerald-800 transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <PresetIcon className={`h-4 w-4 shrink-0 ${preset.iconColor}`} />
                      <span className="truncate">{preset.text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center text-xs font-bold text-emerald-600 space-x-1">
                <span>Start Chatting</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>

            {/* Bento Card: Lab Analyzer */}
            <motion.div 
              variants={itemVariants}
              onClick={() => setCurrentTab("analyzer")}
              className="group cursor-pointer rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] transition-all duration-300 hover:scale-[1.02] hover:border-white/70 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="font-sans text-lg font-bold text-slate-800 transition-colors group-hover:text-emerald-600">
                Lab Biomarker Decoder
              </h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Parse complete blood count (CBC), lipid panels, or thyroid assays. Explain complex medical markers simply.
              </p>

              {/* Quick Preset Reports */}
              <div className="mt-5 space-y-1.5" onClick={(e) => e.stopPropagation()}>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Test with Preloaded Files:</span>
                {reportPresets.map((preset) => {
                  const PresetIcon = preset.icon;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        if (onSelectPresetReport) {
                          onSelectPresetReport(preset.id);
                        }
                        setCurrentTab("analyzer");
                      }}
                      className="flex w-full items-center space-x-2.5 rounded-xl bg-white/30 border border-white/40 backdrop-blur-sm p-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-white/50 hover:border-white/60 hover:text-emerald-800 transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <PresetIcon className={`h-4 w-4 shrink-0 ${preset.iconColor}`} />
                      <div className="truncate grow">
                        <div className="font-bold text-slate-800 text-[11px]">{preset.name}</div>
                        <div className="text-[9px] text-slate-400 truncate">{preset.label}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center text-xs font-bold text-emerald-600 space-x-1">
                <span>Upload Report</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          </div>

          {/* Quick Metabolic Vital Score Banner */}
          <motion.div 
            variants={itemVariants}
            onClick={() => setCurrentTab("assessment")}
            className="group cursor-pointer rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] hover:border-white/70 transition-all duration-300 hover:scale-[1.01]"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shrink-0">
                  <Activity className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">Calculate Your Metabolic Vitality Score</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-lg leading-relaxed font-semibold">
                    Input your body weight, height, sleeping metrics, blood pressure, and resting heart rate to calculate an overall clinical grade out of 100 with guidelines.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 rounded-full bg-emerald-600 border border-emerald-600 px-4 py-2 text-xs font-bold text-white uppercase tracking-wider hover:bg-emerald-700 transition-all self-end sm:self-auto cursor-pointer">
                <span>Assess Now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bento Column 3: Lifestyle Vitals Tracker & Safety Cards */}
        <motion.div variants={itemVariants} className="space-y-8">
          <VitalsWidget vitals={vitals} setVitals={setVitals} />

          {/* Clinical Security Disclaimer */}
          <div className="rounded-3xl border border-amber-200/50 bg-amber-50/50 backdrop-blur-xl p-5 space-y-3 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]">
            <div className="flex items-center space-x-2 text-amber-800">
              <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600" />
              <span className="font-sans text-sm font-bold">Clinical Safety Protocol</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Tap Health AI is built as a supportive, pre-clinical health tool powered by multimodal models. It is designed to assist you in understanding biomarkers and symptoms.
            </p>
            <div className="border-t border-amber-100/50 pt-2 flex flex-col gap-1.5">
              <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-500">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                <span>Does not replace formal medical consultations.</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-500">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                <span>Zero medical diagnostic liability accepted.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
