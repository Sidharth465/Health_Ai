import React, { useState, useEffect } from "react";
import { 
  Upload, 
  FileText, 
  FileWarning, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight, 
  Sparkles, 
  RotateCcw,
  Search,
  Filter,
  Activity,
  Heart,
  Calendar,
  Layers
} from "lucide-react";
import { LAB_TEMPLATES, LabTemplate } from "../data/labTemplates";
import { LabReport, LabMarker } from "../types";

interface LabReportAnalyzerProps {
  presetReportId: string | null;
  clearPresetReport: () => void;
}

export default function LabReportAnalyzer({ presetReportId, clearPresetReport }: LabReportAnalyzerProps) {
  const [reportText, setReportText] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reportResult, setReportResult] = useState<LabReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Interactive Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "abnormal" | "normal">("all");
  const [expandedMarkers, setExpandedMarkers] = useState<Record<string, boolean>>({});

  // Trigger preset report if forwarded from Dashboard
  useEffect(() => {
    if (presetReportId) {
      const template = LAB_TEMPLATES.find((t) => t.id === presetReportId);
      if (template) {
        handleLoadTemplate(template, true);
      }
      clearPresetReport();
    }
  }, [presetReportId]);

  const handleLoadTemplate = (template: LabTemplate, autoTrigger = false) => {
    setReportText(template.text);
    setError(null);
    setReportResult(null);
    
    if (autoTrigger) {
      simulateScanAndAnalyze(template.text);
    }
  };

  const simulateScanAndAnalyze = (textToAnalyze: string) => {
    if (!textToAnalyze.trim()) return;

    setError(null);
    setIsScanning(true);
    setScanProgress(0);

    // Simulate OCR scanner progress
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          // Trigger actual API analysis
          analyzeReportContent(textToAnalyze);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const analyzeReportContent = async (text: string) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/analyze-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportText: text }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to analyze lab report");
      }

      const data: LabReport = await response.json();
      setReportResult(data);
      
      // Auto expand abnormal markers for attention
      const initialExp: Record<string, boolean> = {};
      data.markers.forEach((m) => {
        if (m.status !== "normal") {
          initialExp[m.name] = true;
        }
      });
      setExpandedMarkers(initialExp);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while analyzing the biomarkers. Please make sure the report has clear parameter lists.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setReportText(text || `Extracted parameters from uploaded file: ${file.name}`);
      simulateScanAndAnalyze(text || `Extracted parameters from: ${file.name}`);
    };
    reader.readAsText(file);
  };

  const toggleMarkerExpanded = (name: string) => {
    setExpandedMarkers((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleReset = () => {
    setReportText("");
    setReportResult(null);
    setError(null);
    setSearchQuery("");
    setFilterType("all");
    setExpandedMarkers({});
  };

  // Biomarker search and filtering logic
  const filteredMarkers = reportResult?.markers.filter((marker) => {
    const matchesSearch = marker.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          marker.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterType === "all") return matchesSearch;
    if (filterType === "abnormal") return matchesSearch && marker.status !== "normal";
    if (filterType === "normal") return matchesSearch && marker.status === "normal";
    return matchesSearch;
  }) || [];

  return (
    <div className="space-y-8 animate-fade-in" id="lab-analyzer">
      <div className="border-b border-slate-100 pb-5">
        <h2 className="font-sans text-2xl font-bold tracking-tight text-slate-800">AI Medical Lab Report Analyzer</h2>
        <p className="text-sm text-slate-500 mt-1">Translate complex biomarker sheets and blood counts into simple lifestyle actions.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Input Panel (File Upload and templates) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 space-y-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]">
            <h3 className="font-sans text-xs font-extrabold text-slate-800 tracking-widest uppercase">Select Lab Test Template</h3>
            
            <div className="grid grid-cols-1 gap-3">
              {LAB_TEMPLATES.map((tpl) => {
                const isSelected = reportText === tpl.text && !reportResult;
                return (
                  <button
                    key={tpl.id}
                    onClick={() => handleLoadTemplate(tpl, true)}
                    className={`group w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-white/60 border-white/70 shadow-sm backdrop-blur-md"
                        : "bg-white/30 border-white/40 hover:bg-white/50 hover:border-white/60 backdrop-blur-md"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className={`font-sans text-xs font-bold leading-none ${isSelected ? "text-emerald-700" : "text-slate-700"}`}>
                        {tpl.name}
                      </span>
                      <ArrowRight className="h-3 w-3 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold">{tpl.description}</p>
                  </button>
                );
              })}
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-100"></div>
              <span className="flex-shrink mx-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">or upload text file</span>
              <div className="flex-grow border-t border-slate-100"></div>
            </div>

            {/* Custom file drag upload */}
            <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/50 bg-white/30 backdrop-blur-md p-6 text-center cursor-pointer hover:border-white/70 hover:bg-white/50 transition-colors">
              <Upload className="h-6 w-6 text-slate-400 mb-2" />
              <span className="text-xs font-bold text-slate-700">Drag & drop report text file</span>
              <span className="text-[10px] text-slate-400 mt-1 font-semibold">Supports .txt, plain-text diagnostic summaries</span>
              <input 
                type="file" 
                accept=".txt" 
                onChange={handleFileUpload} 
                className="hidden" 
              />
            </label>

            {/* Editable input text box */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Raw Report Content</label>
              <textarea
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Paste blood test records or laboratory marker text here..."
                rows={8}
                className="w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-md p-3 font-mono text-xs text-slate-800 placeholder-slate-500 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => simulateScanAndAnalyze(reportText)}
                disabled={!reportText.trim() || isScanning || isAnalyzing}
                className="flex-1 rounded-xl bg-emerald-600 text-white py-2.5 text-xs font-bold shadow-md shadow-emerald-600/10 hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none transition-all active:scale-95 cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Analyze Markers</span>
              </button>
              {(reportText || reportResult) && (
                <button
                  onClick={handleReset}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Reset Analyzer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results / Status Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Scanning simulation overlay */}
          {isScanning && (
            <div className="rounded-3xl border border-slate-100 bg-white p-12 shadow-xs flex flex-col items-center justify-center text-center space-y-4 animate-pulse">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                <FileText className="h-10 w-10" />
                <div className="absolute inset-0 border-2 border-emerald-500 rounded-2xl animate-ping opacity-25"></div>
              </div>
              <div>
                <h4 className="font-sans text-base font-extrabold text-slate-800">Scanning Lab Sheet Parameters</h4>
                <p className="text-xs text-slate-500 mt-1 font-semibold">Simulating OCR structure parsing and token isolation...</p>
              </div>
              <div className="w-48 bg-slate-100 h-1.5 rounded-full overflow-hidden border border-slate-200">
                <div className="bg-emerald-600 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
              </div>
              <span className="font-mono text-xs font-black text-emerald-600">{scanProgress}% COMPLETE</span>
            </div>
          )}

          {/* AI Thinking Panel */}
          {isAnalyzing && (
            <div className="rounded-3xl border border-slate-100 bg-white p-12 shadow-xs flex flex-col items-center justify-center text-center space-y-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/50 animate-spin">
                <Activity className="h-10 w-10 animate-pulse" />
              </div>
              <div>
                <h4 className="font-sans text-base font-extrabold text-slate-800">Demystifying Clinical Biomarkers</h4>
                <p className="text-xs text-slate-500 mt-1 font-semibold">Cross-referencing laboratory parameters with physiological guidelines using Gemini...</p>
              </div>
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest animate-pulse">Consulting AI Pathologist</span>
            </div>
          )}

          {/* Error Display */}
          {error && !isScanning && !isAnalyzing && (
            <div className="rounded-3xl border border-red-100 bg-red-50 p-6 flex items-start space-x-3 text-red-900 shadow-xs">
              <FileWarning className="h-6 w-6 text-red-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans text-base font-extrabold text-red-600">Analyzer Malfunction</h4>
                <p className="text-xs mt-1 font-semibold text-red-800">{error}</p>
              </div>
            </div>
          )}

          {/* Idle state */}
          {!isScanning && !isAnalyzing && !reportResult && !error && (
            <div className="rounded-3xl border border-white/40 bg-white/20 backdrop-blur-md border-dashed p-12 text-center flex flex-col items-center justify-center space-y-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-400 border border-slate-100">
                <FileText className="h-7 w-7" />
              </div>
              <div>
                <h4 className="font-sans text-base font-bold text-slate-800">No report analyzed yet</h4>
                <p className="text-xs text-slate-500 mt-1.5 max-w-sm leading-relaxed font-semibold">
                  Select a clinical template from the left panel or upload your own report data to see an instant biochemical breakdown.
                </p>
              </div>
            </div>
          )}

          {/* Diagnostic Report Result */}
          {reportResult && !isScanning && !isAnalyzing && (
            <div className="space-y-6">
              {/* Report summary card */}
              <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-lg font-bold text-slate-800">{reportResult.reportName}</h3>
                      <p className="text-[10px] text-slate-400 flex items-center space-x-1 font-semibold tracking-wider">
                        <Calendar className="h-3 w-3" />
                        <span>Analyzed Jul 14, 2026</span>
                      </p>
                    </div>
                  </div>

                  {reportResult.doctorConsultationNeeded ? (
                    <span className="inline-flex items-center space-x-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 border border-amber-200/50 self-start sm:self-auto shadow-xs">
                      <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                      <span>Doctor Review Advised</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 border border-emerald-200/50 self-start sm:self-auto shadow-xs">
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      <span>Optimal Metabolic Profile</span>
                    </span>
                  )}
                </div>

                <div className="space-y-2.5">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block">Executive Summary</span>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    {reportResult.overallSummary}
                  </p>
                </div>
              </div>

              {/* Biomarkers Breakdown */}
              <div className="space-y-4">
                {/* Search & Filter Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h4 className="font-sans text-base font-bold text-slate-800 tracking-tight flex items-center space-x-1.5">
                    <Activity className="h-5 w-5 text-emerald-600" />
                    <span>Analyzed Biomarkers ({filteredMarkers.length})</span>
                  </h4>

                  <div className="flex items-center space-x-2 shrink-0">
                    {/* Search Input */}
                    <div className="flex items-center space-x-1.5 rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-2.5 py-1.5 text-xs text-slate-700 focus-within:border-white/70 shadow-inner">
                      <Search className="h-3.5 w-3.5 text-slate-500" />
                      <input
                        type="text"
                        placeholder="Search markers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent focus:outline-none max-w-[120px] font-semibold text-slate-800 placeholder-slate-500"
                      />
                    </div>

                    {/* Filter Type */}
                    <div className="flex items-center space-x-1.5 rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-2 py-1.5 text-xs text-slate-700 focus-within:border-white/70 shadow-inner">
                      <Filter className="h-3.5 w-3.5 text-slate-500" />
                      <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value as any)}
                        className="bg-transparent font-semibold focus:outline-none cursor-pointer text-slate-800"
                      >
                        <option value="all" className="bg-white text-slate-800">All Markers</option>
                        <option value="abnormal" className="bg-white text-slate-800">Abnormal Only</option>
                        <option value="normal" className="bg-white text-slate-800">Normal Only</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Markers Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {filteredMarkers.map((marker) => {
                    const isAbnormal = marker.status !== "normal";
                    const isExpanded = !!expandedMarkers[marker.name];
                    
                    // Style indicators
                    const statusStyles = {
                      low: {
                        bg: "bg-blue-50 text-blue-700 border-blue-200",
                        bullet: "bg-blue-500",
                        label: "Low Range"
                      },
                      high: {
                        bg: "bg-red-50 text-red-700 border-red-200",
                        bullet: "bg-red-500",
                        label: "High Range"
                      },
                      normal: {
                        bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
                        bullet: "bg-emerald-500",
                        label: "Optimal Range"
                      }
                    };
 
                    const style = statusStyles[marker.status] || statusStyles.normal;
 
                    return (
                      <div 
                        key={marker.name}
                        onClick={() => toggleMarkerExpanded(marker.name)}
                        className={`rounded-2xl border p-4 transition-all duration-200 bg-white/40 backdrop-blur-md hover:bg-white/60 cursor-pointer shadow-sm ${
                          isAbnormal ? "border-amber-300/50" : "border-white/50"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="font-sans text-xs font-bold text-slate-800 line-clamp-1">{marker.name}</span>
                          <span className={`inline-flex items-center space-x-1 rounded-full px-2 py-0.5 text-[9px] font-bold border ${style.bg}`}>
                            <span className={`h-1 w-1 rounded-full ${style.bullet}`}></span>
                            <span>{style.label}</span>
                          </span>
                        </div>
 
                        {/* Parameter Value and Unit */}
                        <div className="flex items-baseline space-x-1.5 mb-2.5">
                          <span className="font-sans text-xl font-extrabold text-slate-900 tracking-tight">{marker.value}</span>
                          <span className="text-xs font-bold text-slate-400">{marker.unit}</span>
                          <span className="text-[10px] text-slate-400 font-semibold ml-auto">Ref: {marker.referenceRange}</span>
                        </div>
 
                        {/* Collapsible explanations */}
                        <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-40 border-t border-slate-100 pt-2.5 mt-2.5" : "max-h-0"}`}>
                          <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                            {marker.explanation}
                          </p>
                        </div>
 
                        <div className="text-[9px] text-right text-slate-400 font-bold block mt-1.5 select-none">
                          {isExpanded ? "Hide detail" : "Tap for description"}
                        </div>
                      </div>
                    );
                  })}
 
                  {filteredMarkers.length === 0 && (
                    <div className="col-span-1 sm:col-span-2 text-center rounded-2xl border border-dashed border-slate-200 p-6 bg-slate-50/50">
                      <p className="text-xs text-slate-400 font-semibold">No biomarkers found matching your filter criteria.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Plan */}
              <div className="rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] space-y-4">
                <h4 className="font-sans text-xs font-extrabold text-slate-800 tracking-widest uppercase flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-red-500 fill-red-500/10 shrink-0" />
                  <span>Clinical Advisor Diet & Lifestyle Actions</span>
                </h4>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {reportResult.actionItems.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3 rounded-2xl border border-white/50 bg-white/50 p-3.5 shadow-sm backdrop-blur-sm">
                      <div className="mt-0.5 rounded-full bg-emerald-50 text-emerald-600 p-0.5 border border-emerald-100/50 shrink-0">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Doctor consulting trigger */}
              {reportResult.doctorConsultationNeeded && (
                <div className="rounded-3xl border border-red-200 bg-red-50 p-5 space-y-3 shadow-xs">
                  <div className="flex items-center space-x-2 text-red-700">
                    <FileWarning className="h-5 w-5 text-red-600 shrink-0" />
                    <span className="font-sans text-sm font-extrabold uppercase tracking-wide">Professional Consultation Required</span>
                  </div>
                  <p className="text-xs text-red-900 leading-relaxed font-semibold">
                    This report contains several abnormal biomarkers outside of safe reference lines. We highly encourage sharing this summary with your family physician for further clinical correlation and prescription adjustments.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
