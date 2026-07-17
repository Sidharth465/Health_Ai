import { useState } from "react";
import { 
  Activity, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  User, 
  RotateCcw,
  Heart,
  ChevronRight,
  Utensils,
  Dumbbell,
  Compass,
  AlertTriangle,
  Flame,
  Apple,
  Moon,
  Droplet
} from "lucide-react";
import { HealthProfile, HealthAssessment as AssessmentResult } from "../types";

export default function HealthAssessment() {
  // Assessment Form step
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<HealthProfile>({
    age: 35,
    gender: "male",
    weight: 75,
    height: 175,
    systolicBP: 120,
    diastolicBP: 80,
    fastingBloodSugar: undefined,
    activityLevel: "moderate",
    sleepHours: 7,
    waterIntake: 2.5,
    symptoms: [],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const symptomOptions = [
    "Fatigue / Low Energy",
    "Brain Fog / Poor Focus",
    "Headaches",
    "Joint or Muscle Stiffness",
    "Bloating / Acid Reflux",
    "Insomnia / Poor Sleep Quality",
    "Shortness of breath on light effort",
    "Anxiety / Stress",
  ];

  const handleInputChange = (field: keyof HealthProfile, value: any) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSymptomToggle = (symptom: string) => {
    setProfile((prev) => {
      const exists = prev.symptoms.includes(symptom);
      const nextSymptoms = exists
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom];
      return { ...prev, symptoms: nextSymptoms };
    });
  };

  const submitAssessment = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/assess-health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        throw new Error("Failed to calculate metabolic health assessment.");
      }

      const data: AssessmentResult = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while assessing metrics.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setResult(null);
    setError(null);
    setProfile({
      age: 35,
      gender: "male",
      weight: 75,
      height: 175,
      systolicBP: 120,
      diastolicBP: 80,
      fastingBloodSugar: undefined,
      activityLevel: "moderate",
      sleepHours: 7,
      waterIntake: 2.5,
      symptoms: [],
    });
  };

  // Helper for risk status colors
  const getRiskStyle = (risk: string) => {
    const r = risk?.toLowerCase() || "";
    if (r.includes("optimal") || r.includes("low")) {
      return "bg-emerald-50 text-emerald-700 border-emerald-100";
    }
    if (r.includes("moderate") || r.includes("borderline")) {
      return "bg-amber-50 text-amber-700 border-amber-100";
    }
    return "bg-red-50 text-red-700 border-red-100";
  };

  return (
    <div className="space-y-8 animate-fade-in" id="health-assessment">
      <div className="border-b border-gray-100 pb-5">
        <h2 className="font-sans text-2xl font-bold tracking-tight text-gray-900">Metabolic Vitality Assessment</h2>
        <p className="text-sm text-gray-500 mt-1">Get an overall clinical score of your cardiovascular and metabolic health, based on physiological guidelines.</p>
      </div>

      {!result && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Form Box */}
          <div className="lg:col-span-2 rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] space-y-6">
            
            {/* Step Indicators */}
            <div className="flex items-center space-x-2 border-b border-gray-50 pb-4 mb-6">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div 
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition-all ${
                      step === s 
                        ? "bg-emerald-500 text-white shadow-sm" 
                        : step > s 
                          ? "bg-emerald-100 text-emerald-700" 
                          : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && <ChevronRight className="h-4 w-4 text-gray-300 mx-1.5" />}
                </div>
              ))}
              <div className="ml-auto text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Step {step} of 3
              </div>
            </div>

            {/* Error display */}
            {error && (
              <div className="flex items-center space-x-2 rounded-xl bg-red-50 border border-red-100 p-4 text-red-900 text-xs font-semibold">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Form Fields Step 1 */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                <h3 className="font-sans text-base font-bold text-gray-900">Step 1: Physical Demographics</h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600">Age (years)</label>
                    <input 
                      type="number" 
                      value={profile.age}
                      onChange={(e) => handleInputChange("age", parseInt(e.target.value) || 0)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600 font-semibold">Gender</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["male", "female", "other"] as const).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => handleInputChange("gender", g)}
                          className={`rounded-xl border py-2.5 text-xs font-bold capitalize transition-all cursor-pointer ${
                            profile.gender === g
                              ? "bg-emerald-500 text-white border-emerald-500 shadow-sm"
                              : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600">Height (cm)</label>
                    <input 
                      type="number" 
                      value={profile.height}
                      onChange={(e) => handleInputChange("height", parseInt(e.target.value) || 0)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600">Weight (kg)</label>
                    <input 
                      type="number" 
                      value={profile.weight}
                      onChange={(e) => handleInputChange("weight", parseInt(e.target.value) || 0)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="rounded-xl bg-emerald-500 text-white px-5 py-2.5 text-xs font-bold shadow-sm shadow-emerald-200 hover:bg-emerald-600 transition-all active:scale-95 cursor-pointer flex items-center space-x-1.5"
                  >
                    <span>Next: Biomarkers</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Form Fields Step 2 */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                <h3 className="font-sans text-base font-bold text-gray-900">Step 2: Bio-Metrics & Pressure Readings</h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600">Systolic BP (mmHg - Upper Value)</label>
                    <input 
                      type="number" 
                      value={profile.systolicBP}
                      onChange={(e) => handleInputChange("systolicBP", parseInt(e.target.value) || 0)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                      placeholder="e.g., 120"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600">Diastolic BP (mmHg - Lower Value)</label>
                    <input 
                      type="number" 
                      value={profile.diastolicBP}
                      onChange={(e) => handleInputChange("diastolicBP", parseInt(e.target.value) || 0)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                      placeholder="e.g., 80"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-xs font-bold text-gray-600">Fasting Blood Sugar (mg/dL - Optional)</label>
                    <input 
                      type="number" 
                      value={profile.fastingBloodSugar || ""}
                      onChange={(e) => handleInputChange("fastingBloodSugar", parseInt(e.target.value) || undefined)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                      placeholder="e.g., 95 (Leave blank if unknown)"
                    />
                    <p className="text-[10px] text-gray-400 font-medium">Providing fasting blood sugar dramatically improves metabolic risk scores.</p>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep(1)}
                    className="rounded-xl border border-gray-200 bg-white text-gray-600 px-5 py-2.5 text-xs font-bold hover:bg-gray-50 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="rounded-xl bg-emerald-500 text-white px-5 py-2.5 text-xs font-bold shadow-sm shadow-emerald-200 hover:bg-emerald-600 transition-all active:scale-95 cursor-pointer flex items-center space-x-1.5"
                  >
                    <span>Next: Lifestyle</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Form Fields Step 3 */}
            {step === 3 && (
              <div className="space-y-5 animate-fade-in">
                <h3 className="font-sans text-base font-bold text-gray-900">Step 3: Habits & Symptoms</h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600">Physical Activity Level</label>
                    <select
                      value={profile.activityLevel}
                      onChange={(e) => handleInputChange("activityLevel", e.target.value)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden cursor-pointer shadow-inner"
                    >
                      <option value="sedentary">Sedentary (No regular exercise)</option>
                      <option value="moderate">Moderate (Exercise 2-3x / week)</option>
                      <option value="active">Active (Heavy exercise 4-5x / week)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600">Sleep Duration (hours/night)</label>
                    <input 
                      type="number" 
                      value={profile.sleepHours}
                      onChange={(e) => handleInputChange("sleepHours", parseInt(e.target.value) || 0)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-600 font-semibold">Daily Water Hydration (liters)</label>
                    <input 
                      type="number" 
                      step="0.5"
                      value={profile.waterIntake}
                      onChange={(e) => handleInputChange("waterIntake", parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-gray-800 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
                    />
                  </div>

                  {/* Symptoms selector list */}
                  <div className="sm:col-span-2 space-y-2.5">
                    <label className="text-xs font-bold text-gray-600 font-semibold block">Select any experienced symptoms (optional)</label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {symptomOptions.map((sym) => {
                        const isChecked = profile.symptoms.includes(sym);
                        return (
                          <button
                            key={sym}
                            type="button"
                            onClick={() => handleSymptomToggle(sym)}
                            className={`rounded-xl border p-2.5 text-left text-xs font-bold transition-all cursor-pointer truncate ${
                              isChecked
                                ? "bg-emerald-50/80 border-emerald-400 text-emerald-800 backdrop-blur-md shadow-sm"
                                : "bg-white/30 border-white/40 text-gray-600 hover:bg-white/50 backdrop-blur-md"
                            }`}
                          >
                            <span>{sym}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-gray-50">
                  <button
                    onClick={() => setStep(2)}
                    className="rounded-xl border border-gray-200 bg-white text-gray-600 px-5 py-2.5 text-xs font-bold hover:bg-gray-50 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    onClick={submitAssessment}
                    disabled={isLoading}
                    className="rounded-xl bg-emerald-500 text-white px-6 py-2.5 text-xs font-bold shadow-sm shadow-emerald-200 hover:bg-emerald-600 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none transition-all active:scale-95 cursor-pointer flex items-center space-x-1.5"
                  >
                    <Sparkles className="h-4 w-4 text-white shrink-0" />
                    <span>{isLoading ? "Analyzing Profile..." : "Evaluate Metabolic Score"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Guide Panel */}
          <div className="lg:col-span-1 rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 space-y-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]">
            <h4 className="font-sans text-sm font-extrabold text-emerald-950 uppercase tracking-tight flex items-center space-x-1.5">
              <Activity className="h-4.5 w-4.5 text-emerald-600" />
              <span>Vital Metrics Assessment</span>
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed font-semibold">
              The clinical health scorecard estimates your cardiovascular stress and insulin sensitivity using standard biological guidelines:
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-[11px] text-gray-600 font-semibold leading-relaxed">
                  <strong>Blood Pressure Metrics:</strong> Normal BP lines sit below 120/80 mmHg. Elevated BP triggers early cardio-stress warnings.
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-[11px] text-gray-600 font-semibold leading-relaxed">
                  <strong>BMI Metric estimation:</strong> Computed from age, gender, weight, and height profiles.
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-[11px] text-gray-600 font-semibold leading-relaxed">
                  <strong>Fasting Glycemia (sugar):</strong> Healthy ranges fall between 70-100 mg/dL.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading State during assessment submission */}
      {isLoading && (
        <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-12 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] flex flex-col items-center justify-center text-center space-y-4">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 animate-pulse">
            <Activity className="h-10 w-10 animate-spin-slow" />
            <div className="absolute inset-0 border-2 border-emerald-500 rounded-2xl animate-ping opacity-25"></div>
          </div>
          <div>
            <h4 className="font-sans text-base font-extrabold text-gray-900">Calculating Metabolic Index</h4>
            <p className="text-xs text-gray-400 mt-1">Weight-to-height scaling, cardiac workload calculation, and metabolic stress forecasting...</p>
          </div>
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest animate-pulse">Aligning Prevention Criteria</span>
        </div>
      )}

      {/* Assessment scorecard output */}
      {result && !isLoading && (
        <div className="space-y-6 animate-fade-in" id="assessment-scorecard">
          
          {/* Top Score summary widget */}
          <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* Visual radial gauge */}
            <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-50 pb-6 md:pb-0 md:pr-6">
              <div className="relative flex h-36 w-36 items-center justify-center">
                <svg className="absolute h-full w-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    stroke="#f0fdf4"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    stroke="#10b981"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={376.8}
                    strokeDashoffset={376.8 - (376.8 * result.score) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="flex flex-col items-center">
                  <span className="font-sans text-3xl font-extrabold text-gray-900 tracking-tight">{result.score}</span>
                  <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">Score / 100</span>
                </div>
              </div>
              <h4 className="font-sans text-base font-extrabold text-gray-900 mt-3">{result.status}</h4>
            </div>

            {/* Risk profile metrics */}
            <div className="col-span-1 md:col-span-2 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                <span className="text-sm font-bold text-gray-800">Cardiovascular Stress Level:</span>
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-extrabold border ${getRiskStyle(result.cardioRisk)}`}>
                  {result.cardioRisk} Risk
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                <span className="text-sm font-bold text-gray-800">Insulin Sensitivity Level:</span>
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-extrabold border ${getRiskStyle(result.metabolicRisk)}`}>
                  {result.metabolicRisk} Stress
                </span>
              </div>

              {/* Strengths & Weaknesses quick preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block mb-1.5">Physiological Strengths</span>
                  <div className="space-y-1">
                    {result.strengths.map((str, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{str}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider block mb-1.5">Optimization Areas</span>
                  <div className="space-y-1">
                    {result.areasOfConcern.map((con, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-xs font-semibold text-red-800">
                        <AlertTriangle className="h-3.5 w-3.5 text-red-400 shrink-0" />
                        <span className="truncate">{con}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed guidelines panels */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Diet advice */}
            <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] space-y-4">
              <div className="flex items-center space-x-2 text-emerald-900">
                <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
                  <Utensils className="h-5 w-5" />
                </div>
                <span className="font-sans text-sm font-extrabold uppercase tracking-tight">Preventative Diet Advice</span>
              </div>
              <div className="space-y-3">
                {result.dietTips.map((tip, idx) => {
                  const dietIcons = [Apple, Utensils, Heart];
                  const IconComponent = dietIcons[idx % dietIcons.length];
                  return (
                    <div key={idx} className="flex items-start space-x-2.5 rounded-xl bg-gray-50/50 p-3 border border-gray-100/50">
                      <IconComponent className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-gray-700 leading-relaxed">{tip}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Exercise advice */}
            <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] space-y-4">
              <div className="flex items-center space-x-2 text-teal-900">
                <div className="rounded-xl bg-teal-50 p-2 text-teal-600">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <span className="font-sans text-sm font-extrabold uppercase tracking-tight">Clinical Activity Guides</span>
              </div>
              <div className="space-y-3">
                {result.exerciseTips.map((tip, idx) => {
                  const exerciseIcons = [Dumbbell, Flame, Activity];
                  const IconComponent = exerciseIcons[idx % exerciseIcons.length];
                  return (
                    <div key={idx} className="flex items-start space-x-2.5 rounded-xl bg-gray-50/50 p-3 border border-gray-100/50">
                      <IconComponent className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-gray-700 leading-relaxed">{tip}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sleep and Hydration advice */}
            <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] space-y-4">
              <div className="flex items-center space-x-2 text-cyan-900">
                <div className="rounded-xl bg-cyan-50 p-2 text-cyan-600">
                  <Compass className="h-5 w-5" />
                </div>
                <span className="font-sans text-sm font-extrabold uppercase tracking-tight">Lifestyle Tuning</span>
              </div>
              <div className="space-y-3">
                {result.lifestyleTips.map((tip, idx) => {
                  const lifestyleIcons = [Moon, Droplet, Compass];
                  const IconComponent = lifestyleIcons[idx % lifestyleIcons.length];
                  return (
                    <div key={idx} className="flex items-start space-x-2.5 rounded-xl bg-gray-50/50 p-3 border border-gray-100/50">
                      <IconComponent className="h-4 w-4 text-cyan-600 shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-gray-700 leading-relaxed">{tip}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Restart button */}
          <div className="flex justify-center pt-2">
            <button
              onClick={handleReset}
              className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-600 hover:text-emerald-600 hover:bg-emerald-50/50 transition-all active:scale-95 cursor-pointer flex items-center space-x-2"
            >
              <RotateCcw className="h-4 w-4 shrink-0" />
              <span>Calculate New Scorecard</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
