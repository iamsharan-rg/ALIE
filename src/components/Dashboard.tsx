import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  User,
  Shield,
  BarChart3,
  CreditCard,
  PiggyBank,
  Sparkles,
  Calendar,
  Menu,
  X,
  LogOut,
  Clock,
  CloudRain,
  HeartPulse,
  PackageX,
  Briefcase,
  Activity,
  Sliders,
  BellRing,
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { borrowerProfiles } from '../data/mockData';
import { AnimatedNumber } from './ui/AnimatedNumber';

interface EventLogEntry {
  id: string;
  timestamp: string;
  text: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export function Dashboard() {
  const navigate = useNavigate();
  const [selectedProfileId, setSelectedProfileId] = useState('ravi');
  const [timelineIndex, setTimelineIndex] = useState(5); // Month 6 (Jun) by default
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  
  // Real-time ticker
  const [lastUpdated, setLastUpdated] = useState(0);
  
  // Mobile hamburger navbar state
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Background randomizer states updated every 30s
  const [fssOffset, setFssOffset] = useState(0);
  const [incomeOffset, setIncomeOffset] = useState(0);

  // Event Logs state
  const [eventLogs, setEventLogs] = useState<EventLogEntry[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Find active profile
  const activeProfile = borrowerProfiles.find((p) => p.id === selectedProfileId) || borrowerProfiles[0];
  const baselineMonthData = activeProfile.timeline[timelineIndex];

  // Helper to format timestamp
  const getTimestamp = () => {
    const now = new Date();
    const hrs = now.getHours().toString().padStart(2, '0');
    const mins = now.getMinutes().toString().padStart(2, '0');
    const secs = now.getSeconds().toString().padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  // Seed initial logs on profile switch
  useEffect(() => {
    setLastUpdated(0);
    setFssOffset(0);
    setIncomeOffset(0);
    setActiveEventId(null);

    const initialLogs: EventLogEntry[] = [
      {
        id: 'init-1',
        timestamp: getTimestamp(),
        text: `Switched lender profile to ${activeProfile.name} (${activeProfile.occupation}).`,
        type: 'info',
      },
      {
        id: 'init-2',
        timestamp: getTimestamp(),
        text: `Active credit profile ingested. Score: ${baselineMonthData.creditScore}. FSS stability: ${baselineMonthData.fss}%.`,
        type: 'success',
      },
    ];
    setEventLogs(initialLogs);
  }, [selectedProfileId]);

  // Handle Event Log Scrolling
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [eventLogs]);

  // Real-time ticker effect
  useEffect(() => {
    const timer = setInterval(() => {
      setLastUpdated((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Background Randomizer every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const fssRand = Math.floor(Math.random() * 5) - 2; // ±2 points
      const incomeRand = Math.floor(Math.random() * 1001) - 500; // ±₹500
      
      setFssOffset(fssRand);
      setIncomeOffset(incomeRand);
      setLastUpdated(0);

      const logText = `Subtle telemetry fluctuation detected: FSS shifted by ${fssRand >= 0 ? '+' : ''}${fssRand}pts, Income adjusted by ₹${incomeRand >= 0 ? '+' : ''}${incomeRand.toLocaleString()}.`;
      setEventLogs((prev) => [
        ...prev,
        {
          id: `rand-${Date.now()}`,
          timestamp: getTimestamp(),
          text: logText,
          type: 'info',
        },
      ]);
    }, 30000);

    return () => clearInterval(interval);
  }, [selectedProfileId, timelineIndex]);

  // Triggering Life Events
  const triggerLifeEvent = (eventId: string) => {
    if (activeEventId === eventId) {
      // Toggle off to normal
      setActiveEventId(null);
      setLastUpdated(0);
      setEventLogs((prev) => [
        ...prev,
        {
          id: `ev-reset-${Date.now()}`,
          timestamp: getTimestamp(),
          text: 'Life event cleared. System returning to baseline telemetry tracking.',
          type: 'info',
        },
      ]);
      return;
    }

    setActiveEventId(eventId);
    setLastUpdated(0);

    let logText = '';
    let logType: 'info' | 'success' | 'warning' | 'error' = 'info';

    switch (eventId) {
      case 'festival':
        logText = 'Festival Season active. Gig demands surged 140%. Raising borrower EMI ceiling limits safely.';
        logType = 'success';
        break;
      case 'monsoon':
        logText = 'Monsoon Slowdown active. Income contracted 35%. Extending grace period by 7 days immediately.';
        logType = 'warning';
        break;
      case 'medical':
        logText = 'Medical Emergency active. Essential outflow spiked 60%. Triggering 2% interest waiver parameters.';
        logType = 'error';
        break;
      case 'outage':
        logText = 'Severe platform outage. Incomes offline. Deploying micro-repayment structured installments.';
        logType = 'error';
        break;
      case 'joined':
        logText = 'New delivery platform joined. Direct cash flows grew 25%. FSS stepping up gradually.';
        logType = 'success';
        break;
    }

    setEventLogs((prev) => [
      ...prev,
      {
        id: `ev-trigger-${Date.now()}`,
        timestamp: getTimestamp(),
        text: logText,
        type: logType,
      },
    ]);
  };

  // Computing dynamic stats based on base timeline, event modifiers, and randomizers
  let finalIncome = baselineMonthData.income + incomeOffset;
  let finalFss = baselineMonthData.fss + fssOffset;
  let finalRecommendedEmi = [...baselineMonthData.recommendedEmi] as [number, number];
  let finalSpending = baselineMonthData.spending.map((s) => ({ ...s }));
  let finalRiskLevel = baselineMonthData.riskLevel;
  let finalRiskText = baselineMonthData.riskText;
  let activeLenderAlert = 'Continue monitoring. No immediate action required.';

  // Apply event modifiers
  if (activeEventId === 'festival') {
    finalIncome = Math.round(finalIncome * 1.4);
    finalFss = Math.min(99, finalFss + 8);
    finalRecommendedEmi = [
      Math.round(finalRecommendedEmi[0] * 1.2),
      Math.round(finalRecommendedEmi[1] * 1.2),
    ];
    finalRiskLevel = 'Low';
    finalRiskText = 'High-income surge. Perfect repayment buffer.';
    activeLenderAlert = 'Favorable earnings spike. Safely adjust borrower EMI limits upwards.';
  } else if (activeEventId === 'monsoon') {
    finalIncome = Math.round(finalIncome * 0.65);
    finalFss = Math.max(10, finalFss - 12);
    finalRecommendedEmi = [
      Math.round(finalRecommendedEmi[0] * 0.7),
      Math.round(finalRecommendedEmi[1] * 0.7),
    ];
    finalRiskLevel = 'Moderate';
    finalRiskText = 'Monsoon rainfall delays gig traffic grids.';
    activeLenderAlert = 'Repayment stress detected. Recommended Action: Extend window by 7 days.';
  } else if (activeEventId === 'medical') {
    // Spikes spending by 60%, drops savings
    const essential = finalSpending.find((s) => s.category === 'Essential');
    const savings = finalSpending.find((s) => s.category === 'Savings');
    const discretionary = finalSpending.find((s) => s.category === 'Discretionary');
    
    if (essential && savings && discretionary) {
      essential.amount = Math.round(essential.amount * 1.6);
      savings.amount = Math.round(savings.amount * 0.1);
      discretionary.amount = Math.round(discretionary.amount * 0.4);
      
      const total = essential.amount + savings.amount + discretionary.amount;
      essential.percentage = Math.round((essential.amount / total) * 100);
      savings.percentage = Math.round((savings.amount / total) * 100);
      discretionary.percentage = 100 - essential.percentage - savings.percentage;
    }
    
    finalFss = Math.max(10, finalFss - 15);
    finalRiskLevel = 'High';
    finalRiskText = 'Sudden high essential expenditures due to medical bills.';
    activeLenderAlert = 'Severe cash drain. Recommended Action: Activate 2% interest waiver.';
  } else if (activeEventId === 'outage') {
    finalIncome = 0;
    finalFss = Math.max(5, finalFss - 25);
    finalRecommendedEmi = [500, 1000]; // Micro repayment mode
    finalRiskLevel = 'High'; // High severity
    finalRiskText = 'Server system blackout. Cash inflows fully halted.';
    activeLenderAlert = 'Zero active income. Recommended Action: Deploy micro-repayment collections.';
  } else if (activeEventId === 'joined') {
    finalIncome = Math.round(finalIncome * 1.25);
    finalFss = Math.min(99, finalFss + 5);
    finalRecommendedEmi = [
      Math.round(finalRecommendedEmi[0] * 1.15),
      Math.round(finalRecommendedEmi[1] * 1.15),
    ];
    finalRiskLevel = 'Low';
    finalRiskText = 'Multi-platform delivery access is live.';
    activeLenderAlert = 'Multi-stream expansion. Increase baseline borrowing capacity.';
  }

  // Construct complete chart data for the selected month index
  const chartData = activeProfile.timeline.map((t, idx) => {
    if (idx === timelineIndex) {
      return {
        month: t.month,
        income: finalIncome,
        predicted: t.predictedIncome,
      };
    }
    return {
      month: t.month,
      income: t.income,
      predicted: t.predictedIncome,
    };
  });

  return (
    <div className="min-h-screen bg-navy-900 text-white flex flex-col justify-between">
      
      {/* Sleek Top Navbar */}
      <nav className="sticky top-0 z-50 border-b border-navy-600 bg-navy-900/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="p-2 bg-gradient-to-r from-glow-blue to-glow-cyan rounded-lg">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-sm font-bold tracking-wider">ALIE</span>
                <span className="text-[10px] text-glow-cyan block font-mono leading-none">Lending Intelligence</span>
              </div>
            </div>

            {/* Desktop Navbar elements */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-navy-800 border border-navy-600 rounded-lg text-xs font-medium">
                <Clock className="w-4 h-4 text-glow-cyan" />
                <span className="text-gray-400">Last updated:</span>
                <span className="font-mono text-white font-semibold">{lastUpdated}s ago</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-glow-blue to-glow-cyan flex items-center justify-center text-white text-xs font-bold border border-glow-blue/40">
                  {activeProfile.name[0]}
                </div>
                <span className="text-sm font-medium text-gray-300">
                  {activeProfile.name} Kumar
                </span>
              </div>

              <button
                onClick={() => navigate('/')}
                className="p-2 text-gray-400 hover:text-white hover:bg-navy-700/50 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                className="p-2 text-gray-400 hover:text-white focus:outline-none"
              >
                {isMobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileNavOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-navy-600 bg-navy-950 overflow-hidden"
            >
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between p-3 bg-navy-800/60 rounded-xl border border-navy-700">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Clock className="w-4 h-4 text-glow-cyan animate-spin-slow" />
                    <span>Live feed refresh:</span>
                  </div>
                  <span className="font-mono text-xs text-glow-cyan font-bold">{lastUpdated}s ago</span>
                </div>

                <div className="flex items-center gap-3 p-3 bg-navy-800/60 rounded-xl border border-navy-700">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-glow-blue to-glow-cyan flex items-center justify-center text-white text-sm font-bold">
                    {activeProfile.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{activeProfile.name} Kumar</div>
                    <div className="text-[10px] text-gray-400">{activeProfile.occupation}</div>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/')}
                  className="w-full flex items-center justify-center gap-2 p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-sm font-medium transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Exit Session</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Core Dashboard Grid */}
      <div className="flex-1 py-8 container mx-auto px-4 md:px-6">
        
        {/* Dynamic Borrower Profile Selector Header */}
        <div className="mb-6">
          <div className="text-xs text-glow-cyan font-mono tracking-wider uppercase mb-2">
            Borrower Profile Selector
          </div>
          <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide py-2 gap-2 md:grid md:grid-cols-3">
            {borrowerProfiles.map((p) => {
              const isActive = p.id === selectedProfileId;
              const isSelectedRisk =
                p.id === 'arjun' ? 'text-red-400 border-red-500/20 bg-red-500/5' :
                p.id === 'ravi' ? 'text-orange-400 border-orange-500/20 bg-orange-500/5' :
                'text-glow-green border-glow-green/20 bg-glow-green/5';

              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedProfileId(p.id);
                    setTimelineIndex(5); // Reset timeline slider to current month (Jun)
                  }}
                  className={`flex flex-col flex-shrink-0 md:flex-shrink w-48 md:w-auto p-4 border rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'border-glow-blue bg-navy-800 shadow-glow-blue/15 text-white'
                      : 'border-navy-600 bg-navy-800/30 hover:border-navy-600/80 hover:bg-navy-800/50 text-gray-400'
                  }`}
                >
                  <span className="text-sm font-bold mb-0.5">{p.name}</span>
                  <span className="text-xs text-gray-500 mb-2">{p.occupation}</span>
                  <span className={`inline-block py-0.5 px-2 rounded-full text-[10px] font-bold border w-fit ${isSelectedRisk}`}>
                    {p.id === 'arjun' ? 'High Risk' : p.id === 'ravi' ? 'Moderate Risk' : 'Low Risk'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Life Events Simulator Panel */}
        <div className="mb-8">
          <div className="text-xs text-glow-cyan font-mono tracking-wider uppercase mb-3">
            Interactive Life Events Simulator
          </div>
          <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide py-2 gap-2">
            {[
              { id: 'festival', title: 'Festival Season', desc: 'Income spikes 140%', icon: Sparkles, color: 'hover:border-glow-green' },
              { id: 'monsoon', title: 'Monsoon Slowdown', desc: 'Income contracts 35%', icon: CloudRain, color: 'hover:border-glow-orange' },
              { id: 'medical', title: 'Medical Emergency', desc: 'Spending spikes 60%', icon: HeartPulse, color: 'hover:border-red-500' },
              { id: 'outage', title: 'Platform Outage', desc: 'Income cuts for 7 days', icon: PackageX, color: 'hover:border-red-500' },
              { id: 'joined', title: 'New Platform Joined', desc: 'Income grows 25%', icon: Briefcase, color: 'hover:border-glow-cyan' },
            ].map((event) => {
              const EventIcon = event.icon;
              const isEventActive = activeEventId === event.id;

              return (
                <button
                  key={event.id}
                  onClick={() => triggerLifeEvent(event.id)}
                  className={`flex flex-col flex-shrink-0 w-52 p-4 border rounded-xl text-left transition-all duration-300 ${event.color} ${
                    isEventActive
                      ? 'border-glow-blue bg-glow-blue/10 shadow-glow-blue/15 text-white'
                      : 'border-navy-600 bg-navy-800/30 text-gray-400'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`p-2 rounded-lg ${isEventActive ? 'bg-glow-blue text-white' : 'bg-navy-700 text-gray-400'}`}>
                      <EventIcon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold">{event.title}</span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-snug whitespace-normal">
                    {event.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashboard Grid Structure */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          
          {/* LEFT 2-COLUMN CLUSTER */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Cards Header row */}
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Borrower Profile Overview */}
              <Card variant="glow" className="flex flex-col justify-between bg-navy-800/70 border-navy-600">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <User className="w-5 h-5 text-glow-cyan" />
                    <h3 className="text-sm font-semibold tracking-wide uppercase text-gray-400">Borrower File</h3>
                  </div>
                  <h4 className="text-lg font-bold text-white leading-tight">{activeProfile.name} Kumar</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{activeProfile.occupation}</p>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Repayment Status</span>
                    <span className="px-2 py-0.5 rounded bg-glow-green/10 text-glow-green font-bold text-[10px]">
                      {activeProfile.repaymentStatus}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Credit Score</span>
                    <span className="font-mono font-bold text-white">
                      <AnimatedNumber value={baselineMonthData.creditScore} />
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Loan Amount</span>
                    <span className="font-mono font-bold text-white">₹{activeProfile.loanAmount.toLocaleString()}</span>
                  </div>
                </div>
              </Card>

              {/* Repayment Capability Score Dial */}
              <Card
                variant={finalRiskLevel === 'High' ? 'danger' : 'glow'}
                className="bg-navy-800/70 border-navy-600 flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-glow-cyan animate-pulse" />
                  <h3 className="text-sm font-semibold tracking-wide uppercase text-gray-400">Repayment Score</h3>
                </div>

                <div className="flex justify-center relative my-2">
                  {/* Proportionally Resizing Dial */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                    <svg className="transform -rotate-90 w-full h-full">
                      <circle cx="56" cy="56" r="45" stroke="#151D3B" strokeWidth="6" fill="transparent" />
                      <circle
                        cx="56"
                        cy="56"
                        r="45"
                        stroke={finalRiskLevel === 'High' ? '#EF4444' : finalRiskLevel === 'Moderate' ? '#F59E0B' : '#10B981'}
                        strokeWidth="6"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 45}
                        strokeDashoffset={2 * Math.PI * 45 - (finalFss / 100) * (2 * Math.PI * 45)}
                        strokeLinecap="round"
                        className="transition-all duration-700 ease-out-expo"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-2xl sm:text-3xl font-extrabold font-mono" style={{ color: finalRiskLevel === 'High' ? '#EF4444' : finalRiskLevel === 'Moderate' ? '#F59E0B' : '#10B981' }}>
                        <AnimatedNumber value={finalFss} />%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      finalRiskLevel === 'High' ? 'bg-red-500/10 border-red-500/20 text-red-400 animate-pulse' :
                      finalRiskLevel === 'Moderate' ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' :
                      'bg-glow-green/10 border-glow-green/20 text-glow-green'
                    }`}
                  >
                    {finalRiskLevel} Risk Profile
                  </span>
                </div>
              </Card>

              {/* Dynamic EMI Recommendation Card */}
              <Card variant="glow" className="bg-navy-800/70 border-navy-600 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-3">
                  <CreditCard className="w-5 h-5 text-glow-cyan" />
                  <h3 className="text-sm font-semibold tracking-wide uppercase text-gray-400">Dynamic EMI Range</h3>
                </div>

                <div className="space-y-3">
                  <div className="bg-navy-900 border border-navy-700 rounded-lg p-2.5">
                    <div className="text-[10px] text-gray-500 font-medium">Standard Flat EMI</div>
                    <div className="text-base font-bold text-gray-400 line-through">₹6,000/month</div>
                  </div>
                  <div className="bg-glow-blue/5 border border-glow-blue/20 rounded-lg p-2.5 shadow-glow-blue/5">
                    <div className="text-[10px] text-glow-cyan font-semibold flex items-center gap-1">
                      <span>AI Adaptive Target</span>
                      <Sliders className="w-3 h-3 text-glow-cyan animate-pulse" />
                    </div>
                    <div className="text-base font-extrabold text-glow-green font-mono">
                      ₹<AnimatedNumber value={finalRecommendedEmi[0]} /> – ₹<AnimatedNumber value={finalRecommendedEmi[1]} />/mo
                    </div>
                  </div>
                </div>
              </Card>

            </div>

            {/* Responsive Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Income Fluctuation AreaChart */}
              <Card className="bg-navy-800/60 border-navy-600">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-glow-cyan" />
                    <h3 className="text-base font-bold">Income Fluctuation</h3>
                  </div>
                  <span className="text-xs font-bold text-glow-cyan font-mono uppercase bg-navy-700/60 px-2 py-0.5 rounded">
                    Month {timelineIndex + 1} Selected
                  </span>
                </div>

                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="chartBlue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1A2347" />
                      <XAxis dataKey="month" stroke="#6B7280" fontSize={11} />
                      <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => `₹${v / 1000}k`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0F1629',
                          border: '1px solid #1A2347',
                          borderRadius: '8px',
                        }}
                        formatter={(val: any) => [`₹${Number(val).toLocaleString()}`, 'Income']}
                      />
                      <Area
                        type="monotone"
                        dataKey="income"
                        stroke="#3B82F6"
                        strokeWidth={2.5}
                        fill="url(#chartBlue)"
                        animationDuration={600}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex items-center justify-center gap-6 mt-4 text-xs font-medium">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-glow-blue rounded-sm" />
                    <span className="text-gray-400">Actual Income</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 border border-dashed border-gray-400 rounded-sm" />
                    <span className="text-gray-400">Target Range Boundary</span>
                  </div>
                </div>
              </Card>

              {/* Transaction Behavior PieChart */}
              <Card className="bg-navy-800/60 border-navy-600 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <PiggyBank className="w-5 h-5 text-glow-cyan" />
                    <h3 className="text-base font-bold">Transaction Behavior</h3>
                  </div>

                  <div className="flex items-center justify-center relative h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={finalSpending}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="percentage"
                          animationDuration={600}
                        >
                          {finalSpending.map((_, index) => {
                            const colors = ['#10B981', '#F59E0B', '#EF4444'];
                            return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                          })}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-xs text-gray-500 font-mono">Savings</span>
                      <span className="text-lg font-bold text-glow-green font-mono">
                        <AnimatedNumber value={finalSpending.find((s) => s.category === 'Savings')?.percentage || 0} />%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4">
                  {finalSpending.map((item, index) => {
                    const colors = ['bg-[#10B981]', 'bg-[#F59E0B]', 'bg-[#EF4444]'];
                    return (
                      <div key={index} className="bg-navy-900 border border-navy-700/60 rounded-lg p-2 text-center">
                        <div className="flex items-center justify-center gap-1.5 mb-1 text-[10px] text-gray-400">
                          <div className={`w-1.5 h-1.5 rounded-full ${colors[index % colors.length]}`} />
                          <span>{item.category}</span>
                        </div>
                        <div className="text-xs font-bold text-white font-mono">
                          ₹<AnimatedNumber value={item.amount} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

            </div>

            {/* 6-Month Timeline Slider */}
            <Card className="bg-navy-800/50 border-navy-600">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-glow-cyan" />
                  <h3 className="text-base font-bold">6-Month Adaptive Repayment Timeline</h3>
                </div>
                <div className="text-xs text-gray-400 leading-none">
                  Drag the slider to adjust historical monthly views
                </div>
              </div>

              <div className="px-4 py-6">
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={timelineIndex}
                  onChange={(e) => {
                    setTimelineIndex(parseInt(e.target.value));
                    setLastUpdated(0);
                  }}
                  className="w-full h-1 bg-navy-600 rounded-lg appearance-none cursor-pointer focus:outline-none accent-glow-cyan"
                />

                <div className="flex justify-between items-center mt-4 px-1 text-xs text-gray-400 font-semibold font-mono">
                  {activeProfile.timeline.map((t, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setTimelineIndex(idx);
                        setLastUpdated(0);
                      }}
                      className={`transition-colors duration-200 ${
                        idx === timelineIndex
                          ? 'text-glow-cyan font-bold text-[13px] scale-110'
                          : 'hover:text-white'
                      }`}
                    >
                      {t.month}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

          </div>

          {/* RIGHT 1-COLUMN CLUSTER */}
          <div className="space-y-6">
            
            {/* Live Event Log */}
            <Card className="bg-navy-800/80 border-navy-600 h-96 flex flex-col justify-between">
              <div className="flex items-center gap-2 border-b border-navy-600 pb-3">
                <Clock className="w-5 h-5 text-glow-cyan" />
                <h3 className="text-base font-bold">Live Event Log</h3>
              </div>

              <div
                ref={logContainerRef}
                className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 scrollbar-thin scrollbar-thumb-navy-600"
              >
                <AnimatePresence initial={false}>
                  {eventLogs.map((log) => {
                    const iconColor =
                      log.type === 'success' ? 'text-glow-green bg-glow-green/10' :
                      log.type === 'warning' ? 'text-orange-400 bg-orange-500/10' :
                      log.type === 'error' ? 'text-red-400 bg-red-500/10' :
                      'text-glow-cyan bg-glow-blue/10';

                    return (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="p-3 bg-navy-900 border border-navy-700/60 rounded-lg flex items-start gap-2.5 shadow-sm text-xs font-mono relative overflow-hidden group"
                      >
                        {/* Flash keyframe backdrop */}
                        <div className="absolute inset-0 bg-glow-blue/5 opacity-0 group-last:animate-pulse pointer-events-none" />
                        
                        <div className={`p-1.5 rounded ${iconColor} flex-shrink-0 mt-0.5`}>
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-500 font-bold block mb-0.5">
                            {log.timestamp}
                          </span>
                          <span className="text-gray-300 leading-relaxed">{log.text}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="border-t border-navy-600 pt-3 text-[10px] text-center text-gray-500 font-mono tracking-wide">
                Console logs locking active
              </div>
            </Card>

            {/* Lender Insights Panel */}
            <Card
              variant={finalRiskLevel === 'High' ? 'danger' : 'glow'}
              className="bg-navy-800/80 border-navy-600"
            >
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-glow-cyan animate-pulse" />
                <h3 className="text-base font-bold">Lender Insights</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-navy-900 border border-navy-700/60 rounded-xl p-4">
                  <div className="p-2 bg-glow-blue/10 rounded-lg mt-0.5 flex-shrink-0">
                    <Activity className="w-4 h-4 text-glow-cyan" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide">Flow Stability Telemetry</h4>
                    <p className="text-sm font-semibold text-white leading-relaxed mt-1">
                      {finalRiskText}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-navy-900 border border-navy-700/60 rounded-xl p-4">
                  <div className="p-2 bg-glow-cyan/10 rounded-lg mt-0.5 flex-shrink-0">
                    <BellRing className="w-4 h-4 text-glow-cyan" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide">ALIE Recommendation</h4>
                    <p className="text-sm font-semibold text-glow-cyan leading-relaxed mt-1">
                      {activeLenderAlert}
                    </p>
                  </div>
                </div>

                {/* Lender Action Buttons - fully width stacked on mobile */}
                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    variant="primary"
                    onClick={() => {
                      setEventLogs((prev) => [
                        ...prev,
                        {
                          id: `lender-action-${Date.now()}`,
                          timestamp: getTimestamp(),
                          text: `Lender implemented dynamic mitigation recommendation: "${activeLenderAlert}".`,
                          type: 'success',
                        },
                      ]);
                      setLastUpdated(0);
                    }}
                    className="w-full py-2.5 text-xs font-semibold"
                  >
                    Apply Mitigation Action
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setEventLogs((prev) => [
                        ...prev,
                        {
                          id: `lender-contact-${Date.now()}`,
                          timestamp: getTimestamp(),
                          text: `Lender established direct communication channel with ${activeProfile.name}.`,
                          type: 'info',
                        },
                      ]);
                      setLastUpdated(0);
                    }}
                    className="w-full py-2.5 text-xs font-semibold border-navy-600"
                  >
                    Establish Secure Channel
                  </Button>
                </div>
              </div>
            </Card>

          </div>

        </div>

      </div>

      {/* Mini Footer */}
      <footer className="py-6 border-t border-navy-600 bg-navy-950/60">
        <div className="container mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 font-mono">
          <span>ALIE Lending Engine Simulator v2.4</span>
          <span>India Sandbox environment active</span>
        </div>
      </footer>

    </div>
  );
}
