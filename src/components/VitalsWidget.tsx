import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Check, 
  Award, 
  Flame, 
  GlassWater, 
  Moon, 
  Footprints, 
  Smile, 
  Weight, 
  Heart,
  Zap,
  Bed,
  Brain,
  AlertCircle
} from "lucide-react";
import { VitalsState } from "../types";

interface VitalsWidgetProps {
  vitals: VitalsState;
  setVitals: React.Dispatch<React.SetStateAction<VitalsState>>;
}

export default function VitalsWidget({ vitals, setVitals }: VitalsWidgetProps) {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Targets
  const WATER_TARGET = 3.0; // Liters
  const STEPS_TARGET = 10000;

  const showConfirmation = (message: string) => {
    setSuccessMsg(message);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const addWater = (amount: number) => {
    setVitals((prev) => {
      const next = Math.min(6, Math.max(0, parseFloat((prev.waterIntake + amount).toFixed(2))));
      return { ...prev, waterIntake: next };
    });
    showConfirmation(`Added ${amount * 1000}ml of water`);
  };

  const addSteps = (amount: number) => {
    setVitals((prev) => {
      const next = Math.max(0, prev.steps + amount);
      return { ...prev, steps: next };
    });
    showConfirmation(`Added ${amount} steps`);
  };

  const updateSleep = (hours: number) => {
    setVitals((prev) => ({ ...prev, sleepHours: hours }));
  };

  const updateWeight = (kg: number) => {
    setVitals((prev) => ({ ...prev, weight: kg }));
  };

  const updateHeartRate = (bpm: number) => {
    setVitals((prev) => ({ ...prev, heartRate: bpm }));
  };

  const updateMood = (mood: VitalsState["mood"]) => {
    setVitals((prev) => ({ ...prev, mood }));
    showConfirmation(`Logged mood as ${mood}`);
  };

  const waterPercentage = Math.min(100, Math.round((vitals.waterIntake / WATER_TARGET) * 100));
  const stepsPercentage = Math.min(100, Math.round((vitals.steps / STEPS_TARGET) * 100));

  const moodIcons = {
    energetic: Zap,
    calm: Smile,
    tired: Bed,
    stressed: Brain,
    unwell: AlertCircle,
  };

  const moodColors = {
    energetic: "bg-amber-50 text-amber-700 border-amber-200",
    calm: "bg-emerald-50 text-emerald-700 border-emerald-200",
    tired: "bg-indigo-50 text-indigo-700 border-indigo-200",
    stressed: "bg-slate-100 text-slate-700 border-slate-300",
    unwell: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <div className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]" id="vitals-widget">
      <div className="flex items-center justify-between border-b border-white/40 pb-4 mb-6">
        <div>
          <h3 className="font-sans text-lg font-bold text-slate-800">Your Health Tracker</h3>
          <p className="text-xs text-slate-500">Log vitals to refine your medical assessments</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/50">
          <Award className="h-5 w-5" />
        </div>
      </div>

      {successMsg && (
        <div className="mb-4 flex items-center space-x-2 rounded-xl bg-emerald-50 border border-emerald-100 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition-all">
          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
        {/* Hydration */}
        <div className="rounded-2xl bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-md p-4 border border-white/50 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <span className="flex items-center space-x-2 text-sm font-semibold text-blue-900">
              <GlassWater className="h-5 w-5 text-blue-600" />
              <span>Hydration Goal</span>
            </span>
            <span className="text-xs font-bold text-blue-600">{vitals.waterIntake}L / {WATER_TARGET}L</span>
          </div>

          <div className="relative h-2 w-full overflow-hidden rounded-full bg-blue-100/50 mb-4">
            <div 
              className="h-full rounded-full bg-blue-500 transition-all duration-500" 
              style={{ width: `${waterPercentage}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-blue-500">{waterPercentage}% Complete</span>
            <div className="flex space-x-1">
              <button 
                onClick={() => addWater(0.25)} 
                className="flex items-center space-x-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-blue-600 shadow-xs border border-blue-100 hover:bg-blue-50/50 active:scale-95 transition-all cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>250ml</span>
              </button>
              <button 
                onClick={() => addWater(0.5)} 
                className="flex items-center space-x-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-blue-600 shadow-xs border border-blue-100 hover:bg-blue-50/50 active:scale-95 transition-all cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>500ml</span>
              </button>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="rounded-2xl bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-md p-4 border border-white/50 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <span className="flex items-center space-x-2 text-sm font-semibold text-amber-900">
              <Footprints className="h-5 w-5 text-amber-600" />
              <span>Activity Goal</span>
            </span>
            <span className="text-xs font-bold text-amber-600">{vitals.steps.toLocaleString()} / {STEPS_TARGET}</span>
          </div>

          <div className="relative h-2 w-full overflow-hidden rounded-full bg-amber-100/50 mb-4">
            <div 
              className="h-full rounded-full bg-amber-500 transition-all duration-500" 
              style={{ width: `${stepsPercentage}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-amber-600">{stepsPercentage}% Complete</span>
            <div className="flex space-x-1">
              <button 
                onClick={() => addSteps(1000)} 
                className="flex items-center space-x-1.5 rounded-lg bg-white px-3 py-1 text-xs font-bold text-amber-600 shadow-xs border border-amber-100 hover:bg-amber-50/50 active:scale-95 transition-all cursor-pointer"
              >
                <Flame className="h-3 w-3 text-amber-500" />
                <span>+1k Steps</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sleep Hours & Heart Rate */}
        <div className="rounded-2xl bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-md p-4 border border-white/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3.5">
            <span className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
              <Moon className="h-4.5 w-4.5 text-indigo-500" />
              <span>Sleep Duration</span>
            </span>
            <div className="flex items-center space-x-1.5">
              <input 
                type="number" 
                value={vitals.sleepHours || ""} 
                onChange={(e) => updateSleep(parseFloat(e.target.value) || 0)}
                className="w-12 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center text-xs font-bold text-slate-800 focus:border-emerald-500 focus:outline-hidden"
              />
              <span className="text-[10px] font-bold text-slate-400">hrs</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3.5">
            <span className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
              <Heart className="h-4.5 w-4.5 text-red-500" />
              <span>Resting Heart Rate</span>
            </span>
            <div className="flex items-center space-x-1.5">
              <input 
                type="number" 
                value={vitals.heartRate || ""} 
                onChange={(e) => updateHeartRate(parseInt(e.target.value) || 0)}
                className="w-12 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center text-xs font-bold text-slate-800 focus:border-emerald-500 focus:outline-hidden"
              />
              <span className="text-[10px] font-bold text-slate-400">bpm</span>
            </div>
          </div>
        </div>

        {/* Weight & Mood */}
        <div className="rounded-2xl bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-md p-4 border border-white/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3.5">
            <span className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
              <Weight className="h-4.5 w-4.5 text-emerald-600" />
              <span>Body Weight</span>
            </span>
            <div className="flex items-center space-x-1.5">
              <input 
                type="number" 
                value={vitals.weight || ""} 
                onChange={(e) => updateWeight(parseFloat(e.target.value) || 0)}
                className="w-12 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center text-xs font-bold text-slate-800 focus:border-emerald-500 focus:outline-hidden"
              />
              <span className="text-[10px] font-bold text-slate-400">kg</span>
            </div>
          </div>

          {/* Mood Selection */}
          <div className="border-t border-slate-100 pt-3.5">
            <span className="flex items-center space-x-2 text-xs font-bold text-slate-400 mb-2.5">
              <Smile className="h-4 w-4 text-emerald-500" />
              <span>Current Mood</span>
            </span>
            <div className="flex flex-wrap justify-between gap-1">
              {(["energetic", "calm", "tired", "stressed", "unwell"] as const).map((mood) => {
                const MoodIcon = moodIcons[mood];
                const isSelected = vitals.mood === mood;
                return (
                  <button
                    key={mood}
                    onClick={() => updateMood(mood)}
                    title={mood}
                    className={`flex flex-col items-center justify-center rounded-lg border p-1.5 text-xs font-semibold transition-all cursor-pointer grow basis-[18%] ${
                      isSelected ? moodColors[mood] : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50 hover:text-slate-700"
                    }`}
                  >
                    <MoodIcon className="h-4 w-4 mb-1" />
                    <span className="text-[9px] font-bold capitalize truncate max-w-[40px] sm:max-w-none">{mood}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
