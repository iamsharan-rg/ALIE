import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  HelpCircle,
  Activity,
  Sliders,
  BellRing,
  AlertTriangle,
  ShieldAlert,
  Ban,
  TrendingUp,
  Cpu,
  ShieldCheck,
  Percent,
  Users,
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export function LandingPage() {
  return (
    <div className="relative min-h-screen bg-navy-900 overflow-hidden text-white">
      {/* Slow Moving Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-10 left-10 md:top-20 md:left-20 w-72 h-72 md:w-96 md:h-96 bg-glow-blue/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 40, -40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-10 right-10 md:bottom-20 md:right-20 w-72 h-72 md:w-96 md:h-96 bg-glow-cyan/10 rounded-full blur-3xl"
        />
      </div>

      <Navigation />
      <Hero />
      <SocialProofBar />
      <ProblemSection />
      <SolutionSection />
      <CTASection />
      <Footer />
    </div>
  );
}

function Navigation() {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-900/80 backdrop-blur-md border-b border-navy-600">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="p-2 bg-gradient-to-r from-glow-blue to-glow-cyan rounded-lg">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-wider">ALIE</span>
              <div className="text-[10px] text-glow-cyan font-mono leading-none">Lending Intelligence</div>
            </div>
          </div>

          <Button
            onClick={() => navigate('/login')}
            className="px-4 py-2 text-xs md:text-sm font-semibold rounded-lg bg-gradient-to-r from-glow-blue to-glow-cyan"
          >
            See It Live
          </Button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const navigate = useNavigate();

  const handleScrollToProblem = () => {
    document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-700/50 border border-glow-blue/20 rounded-full mb-4">
            <ShieldCheck className="w-4 h-4 text-glow-cyan animate-pulse" />
            <span className="text-xs md:text-sm text-gray-300 font-medium tracking-wide">
              Next-Generation Lending Intelligence
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
            Your Income Fluctuates.
            <br />
            <span className="glow-text">Your Loan Shouldn't Punish You For It.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto font-normal leading-relaxed">
            ALIE continuously monitors your real financial behavior and adapts your repayment — so you never miss a payment just because you had a bad month.
          </p>

          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={() => navigate('/login')} className="w-full sm:w-auto flex items-center justify-center gap-2">
              <span>See It Live</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="secondary"
              onClick={handleScrollToProblem}
              className="w-full sm:w-auto flex items-center justify-center gap-2 border-navy-600 hover:border-glow-cyan"
            >
              <span>How It Works</span>
              <HelpCircle className="w-5 h-5 text-glow-cyan" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialProofBar() {
  const stats = [
    {
      value: '43M+',
      label: 'Gig Workers in India',
      icon: Users,
    },
    {
      value: '68%',
      label: 'Denied Formal Credit',
      icon: Percent,
    },
    {
      value: '3x',
      label: 'Lower Default Rate with Adaptive Repayment',
      icon: TrendingUp,
    },
  ];

  return (
    <section className="py-12 bg-navy-800/40 border-y border-navy-600">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center text-center"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div key={index} variants={fadeInUp} className="flex flex-col items-center p-4">
                <div className="p-3 bg-navy-700/50 rounded-xl mb-3 border border-navy-600">
                  <Icon className="w-6 h-6 text-glow-cyan" />
                </div>
                <div className="text-3xl md:text-4xl font-extrabold glow-text mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-400 font-medium max-w-xs">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      title: 'Fixed EMIs ignore your income reality',
      desc: 'Traditional banks demand equal sums monthly, neglecting gig cycles or platform lags.',
      icon: AlertTriangle,
    },
    {
      title: 'One bad month can damage your credit forever',
      desc: 'Late fees and immediate bureau downgrades occur, blocking future security access.',
      icon: ShieldAlert,
    },
    {
      title: 'Millions of gig workers are denied loans they can repay',
      desc: 'Credit history frameworks assess freelancers poorly, resulting in sweeping application denials.',
      icon: Ban,
    },
  ];

  return (
    <section id="problem" className="py-20 bg-navy-900 border-b border-navy-600">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Traditional Loans <span className="glow-text">Were Not Built For You</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400">
              The conventional finance ecosystem requires rigid earnings consistency. Gig jobs do not.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {problems.map((prob, index) => {
            const Icon = prob.icon;
            return (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-red-500/20 hover:border-red-500/40 bg-navy-800/40 backdrop-blur-sm p-6 flex flex-col justify-between transition-all duration-300">
                  <div>
                    <div className="p-3 bg-red-500/10 rounded-xl w-fit mb-4">
                      <Icon className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-white mb-2 leading-snug">
                      {prob.title}
                    </h3>
                  </div>
                  <p className="text-xs md:text-sm text-gray-400 mt-2 leading-relaxed">
                    {prob.desc}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function SolutionSection() {
  const solutions = [
    {
      title: 'Continuous Monitoring',
      desc: 'Watches your income trends and expense velocities in real time with high data privacy.',
      icon: Activity,
    },
    {
      title: 'Adaptive EMI',
      desc: 'Dynamically scales and adjusts what you owe based strictly on what you earn in a cycle.',
      icon: Sliders,
    },
    {
      title: 'Early Warning System',
      desc: 'Flags micro-repayment stress 18-30 days before it cascades into a technical default.',
      icon: BellRing,
    },
  ];

  return (
    <section className="py-20 bg-navy-800/20 border-b border-navy-600">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Meet ALIE — <span className="glow-text">Lending That Thinks Like You Live</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400">
              AI-engineered lending interfaces that adapt dynamically to freelancers and variable workers.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {solutions.map((sol, index) => {
            const Icon = sol.icon;
            return (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-glow-blue/20 hover:border-glow-blue/40 bg-navy-800/40 backdrop-blur-sm p-6 flex flex-col justify-between transition-all duration-300">
                  <div>
                    <div className="p-3 bg-glow-blue/10 rounded-xl w-fit mb-4">
                      <Icon className="w-6 h-6 text-glow-cyan animate-pulse" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-white mb-2 leading-snug">
                      {sol.title}
                    </h3>
                  </div>
                  <p className="text-xs md:text-sm text-gray-400 mt-2 leading-relaxed">
                    {sol.desc}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-navy-950">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto p-8 md:p-12 rounded-2xl bg-gradient-to-r from-navy-800 to-navy-700/80 border border-glow-blue/20 text-center relative overflow-hidden"
        >
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              The Future of Lending is <span className="glow-text">Adaptive</span>
            </h2>
            <p className="text-sm md:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
              Experience the power of an intelligent repayment interface. Try our live dashboard simulator now.
            </p>
            <div className="pt-4 flex justify-center">
              <Button onClick={() => navigate('/login')} className="w-full sm:w-auto px-8 py-4 flex items-center justify-center gap-2">
                <span>Explore the Dashboard</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-600 py-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-r from-glow-blue to-glow-cyan rounded-lg">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs md:text-sm text-gray-400">
              Adaptive Lending Intelligence Engine © 2026
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[10px] md:text-xs text-gray-500 font-mono">
              Designed for Hackathon Simulation
            </span>
            <span className="text-[10px] md:text-xs text-gray-500 font-mono">
              Full Privacy Safe Encryption
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
