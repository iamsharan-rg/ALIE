import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Landmark, FileUp, Smartphone, ShieldCheck, CheckCircle2, RefreshCw } from 'lucide-react';
import { Card } from './ui/Card';

export function OnboardingPage() {
  const [syncingState, setSyncingState] = useState<'idle' | 'syncing' | 'completed'>('idle');
  const [syncProgress, setSyncProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const navigate = useNavigate();

  const options = [
    {
      id: 'bank',
      title: 'Link Bank Account',
      description: 'Connect securely using direct bank open API pipelines.',
      icon: Landmark,
      color: 'from-blue-500 to-indigo-500',
    },
    {
      id: 'statement',
      title: 'Upload Statement',
      description: 'Upload PDF transaction histories from your phone or PC.',
      icon: FileUp,
      color: 'from-cyan-500 to-teal-500',
    },
    {
      id: 'upi',
      title: 'Connect UPI',
      description: 'Link your UPI application handles for instant audit logs.',
      icon: Smartphone,
      color: 'from-emerald-500 to-green-500',
    },
  ];

  const handleSync = () => {
    setSyncingState('syncing');
    setSyncProgress(0);
  };

  useEffect(() => {
    if (syncingState !== 'syncing') return;

    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setSyncingState('completed');
          return 100;
        }
        return prev + 4;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [syncingState]);

  useEffect(() => {
    if (syncingState !== 'syncing') return;

    if (syncProgress < 25) {
      setStatusText('Establishing handshake with secure servers...');
    } else if (syncProgress < 55) {
      setStatusText('Ingesting historical transaction statements...');
    } else if (syncProgress < 85) {
      setStatusText('Running ML capability intelligence scores...');
    } else {
      setStatusText('Applying stress multipliers...');
    }
  }, [syncProgress, syncingState]);

  useEffect(() => {
    if (syncingState === 'completed') {
      const timeout = setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [syncingState, navigate]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900 px-4 py-20">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-glow-blue/15 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-glow-cyan/15 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl z-10"
      >
        <Card variant="glow" className="p-6 md:p-10 bg-navy-800/90 border-navy-600">
          <AnimatePresence mode="wait">
            {syncingState === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    Connect Your <span className="glow-text">Financial Identity</span>
                  </h2>
                  <p className="text-gray-400 text-sm max-w-md mx-auto">
                    ALIE requires dynamic transaction access to calculate your adaptive repayment capacity accurately.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  {options.map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSync()}
                        className="group w-full flex flex-col md:flex-row items-center md:text-left gap-4 p-5 md:p-6 border border-navy-600 rounded-xl bg-navy-700/30 hover:border-glow-blue/50 hover:bg-navy-700/50 hover:shadow-glow-blue/10 transition-all duration-300 focus:outline-none"
                      >
                        <div className={`p-4 bg-gradient-to-br ${opt.color} rounded-xl text-white group-hover:scale-105 transition-transform duration-300 flex-shrink-0`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white group-hover:text-glow-cyan transition-colors duration-300 mb-1">
                            {opt.title}
                          </h3>
                          <p className="text-sm text-gray-400 leading-relaxed">
                            {opt.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {syncingState === 'syncing' && (
              <motion.div
                key="syncing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10 space-y-6"
              >
                <div className="flex justify-center">
                  <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-navy-700/40 border border-glow-blue/20">
                    <RefreshCw className="w-10 h-10 text-glow-cyan animate-spin" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">Syncing Financial Records</h3>
                  <p className="text-sm text-glow-cyan font-mono">{syncProgress}%</p>
                </div>

                <div className="max-w-md mx-auto w-full bg-navy-900 border border-navy-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-glow-blue to-glow-cyan h-full"
                    style={{ width: `${syncProgress}%` }}
                    transition={{ ease: 'easeOut' }}
                  />
                </div>

                <p className="text-xs text-gray-400 font-medium animate-pulse">
                  {statusText}
                </p>
              </motion.div>
            )}

            {syncingState === 'completed' && (
              <motion.div
                key="completed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="flex justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="p-4 bg-glow-green/10 border border-glow-green/30 rounded-full text-glow-green shadow-glow-green/20"
                  >
                    <CheckCircle2 className="w-16 h-16" />
                  </motion.div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-glow-green">Data Synced Successfully</h3>
                  <p className="text-gray-400 text-sm max-w-sm mx-auto">
                    Repayment scores calculated. Preparing intelligence dashboard workspace...
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-navy-600 flex items-center justify-center gap-2 text-xs text-gray-500">
            <ShieldCheck className="w-4 h-4 text-glow-cyan" />
            <span>256-bit SSL encrypted transit standard</span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
