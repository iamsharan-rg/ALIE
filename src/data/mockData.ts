export interface IncomeData {
  month: string;
  income: number;
  predicted: number;
}

export interface SpendingData {
  category: string;
  amount: number;
  percentage: number;
}

export interface MonthData {
  month: string;
  income: number;
  predictedIncome: number;
  fss: number; // Flow Stability Score
  spending: SpendingData[];
  creditScore: number;
  recommendedEmi: [number, number];
  riskLevel: 'Low' | 'Moderate' | 'High';
  riskText: string;
}

export interface Borrower {
  id: string;
  name: string;
  occupation: string;
  loanAmount: number;
  incomeRange: { min: number; max: number };
  repaymentStatus: string;
  timeline: MonthData[];
}

export const borrowerProfiles: Borrower[] = [
  {
    id: 'ravi',
    name: 'Ravi',
    occupation: 'Delivery Partner',
    loanAmount: 50000,
    incomeRange: { min: 8000, max: 18000 },
    repaymentStatus: 'Active',
    timeline: [
      {
        month: 'Jan',
        income: 15000,
        predictedIncome: 14500,
        fss: 70,
        spending: [
          { category: 'Essential', amount: 8000, percentage: 53 },
          { category: 'Discretionary', amount: 4000, percentage: 27 },
          { category: 'Savings', amount: 3000, percentage: 20 },
        ],
        creditScore: 680,
        recommendedEmi: [4500, 6000],
        riskLevel: 'Moderate',
        riskText: 'Stable cash inflows from high gig volumes.',
      },
      {
        month: 'Feb',
        income: 9000,
        predictedIncome: 9500,
        fss: 62,
        spending: [
          { category: 'Essential', amount: 7200, percentage: 80 },
          { category: 'Discretionary', amount: 1300, percentage: 14 },
          { category: 'Savings', amount: 500, percentage: 6 },
        ],
        creditScore: 675,
        recommendedEmi: [2700, 3600],
        riskLevel: 'High',
        riskText: 'Low gig demand resulting in tight essential coverage.',
      },
      {
        month: 'Mar',
        income: 13000,
        predictedIncome: 12500,
        fss: 68,
        spending: [
          { category: 'Essential', amount: 7800, percentage: 60 },
          { category: 'Discretionary', amount: 3200, percentage: 25 },
          { category: 'Savings', amount: 2000, percentage: 15 },
        ],
        creditScore: 680,
        recommendedEmi: [3900, 5200],
        riskLevel: 'Moderate',
        riskText: 'Recovering income; essential bills well within bounds.',
      },
      {
        month: 'Apr',
        income: 12000,
        predictedIncome: 12000,
        fss: 66,
        spending: [
          { category: 'Essential', amount: 7500, percentage: 62 },
          { category: 'Discretionary', amount: 3000, percentage: 25 },
          { category: 'Savings', amount: 1500, percentage: 13 },
        ],
        creditScore: 680,
        recommendedEmi: [3600, 4800],
        riskLevel: 'Moderate',
        riskText: 'Steady earnings; moderate savings buffer maintained.',
      },
      {
        month: 'May',
        income: 16000,
        predictedIncome: 15500,
        fss: 72,
        spending: [
          { category: 'Essential', amount: 8200, percentage: 51 },
          { category: 'Discretionary', amount: 4800, percentage: 30 },
          { category: 'Savings', amount: 3000, percentage: 19 },
        ],
        creditScore: 685,
        recommendedEmi: [4800, 6400],
        riskLevel: 'Low',
        riskText: 'Peak performance; solid buffer for discretionary spends.',
      },
      {
        month: 'Jun',
        income: 14000,
        predictedIncome: 14000,
        fss: 70,
        spending: [
          { category: 'Essential', amount: 8500, percentage: 61 },
          { category: 'Discretionary', amount: 3500, percentage: 25 },
          { category: 'Savings', amount: 2000, percentage: 14 },
        ],
        creditScore: 680,
        recommendedEmi: [4200, 5600],
        riskLevel: 'Moderate',
        riskText: 'Normal operations; default risk remains low/moderate.',
      },
    ],
  },
  {
    id: 'priya',
    name: 'Priya',
    occupation: 'Freelance Designer',
    loanAmount: 120000,
    incomeRange: { min: 12000, max: 35000 },
    repaymentStatus: 'Active',
    timeline: [
      {
        month: 'Jan',
        income: 22000,
        predictedIncome: 21000,
        fss: 86,
        spending: [
          { category: 'Essential', amount: 10000, percentage: 45 },
          { category: 'Discretionary', amount: 6000, percentage: 27 },
          { category: 'Savings', amount: 6000, percentage: 28 },
        ],
        creditScore: 760,
        recommendedEmi: [6600, 8800],
        riskLevel: 'Low',
        riskText: 'High savings buffer and excellent project payments.',
      },
      {
        month: 'Feb',
        income: 28000,
        predictedIncome: 26000,
        fss: 90,
        spending: [
          { category: 'Essential', amount: 10500, percentage: 38 },
          { category: 'Discretionary', amount: 8500, percentage: 30 },
          { category: 'Savings', amount: 9000, percentage: 32 },
        ],
        creditScore: 765,
        recommendedEmi: [8400, 11200],
        riskLevel: 'Low',
        riskText: 'Corporate styling retainer received; top savings tier.',
      },
      {
        month: 'Mar',
        income: 20000,
        predictedIncome: 22000,
        fss: 84,
        spending: [
          { category: 'Essential', amount: 9800, percentage: 49 },
          { category: 'Discretionary', amount: 5200, percentage: 26 },
          { category: 'Savings', amount: 5000, percentage: 25 },
        ],
        creditScore: 760,
        recommendedEmi: [6000, 8000],
        riskLevel: 'Low',
        riskText: 'Brief lull between contracts; savings buffer covers EMI.',
      },
      {
        month: 'Apr',
        income: 35000,
        predictedIncome: 30000,
        fss: 92,
        spending: [
          { category: 'Essential', amount: 11000, percentage: 31 },
          { category: 'Discretionary', amount: 12000, percentage: 34 },
          { category: 'Savings', amount: 12000, percentage: 35 },
        ],
        creditScore: 770,
        recommendedEmi: [10500, 14000],
        riskLevel: 'Low',
        riskText: 'Multiple logo assignments completed successfully.',
      },
      {
        month: 'May',
        income: 26000,
        predictedIncome: 27000,
        fss: 88,
        spending: [
          { category: 'Essential', amount: 10200, percentage: 39 },
          { category: 'Discretionary', amount: 7800, percentage: 30 },
          { category: 'Savings', amount: 8000, percentage: 31 },
        ],
        creditScore: 765,
        recommendedEmi: [7800, 10400],
        riskLevel: 'Low',
        riskText: 'Steady freelance flow with consistent digital sales.',
      },
      {
        month: 'Jun',
        income: 30000,
        predictedIncome: 29000,
        fss: 91,
        spending: [
          { category: 'Essential', amount: 10800, percentage: 36 },
          { category: 'Discretionary', amount: 9200, percentage: 31 },
          { category: 'Savings', amount: 10000, percentage: 33 },
        ],
        creditScore: 765,
        recommendedEmi: [9000, 12000],
        riskLevel: 'Low',
        riskText: 'Outstanding repayment record; solid income stream.',
      },
    ],
  },
  {
    id: 'arjun',
    name: 'Arjun',
    occupation: 'Seasonal Worker',
    loanAmount: 30000,
    incomeRange: { min: 6000, max: 14000 },
    repaymentStatus: 'Active',
    timeline: [
      {
        month: 'Jan',
        income: 10000,
        predictedIncome: 10500,
        fss: 48,
        spending: [
          { category: 'Essential', amount: 7000, percentage: 70 },
          { category: 'Discretionary', amount: 2000, percentage: 20 },
          { category: 'Savings', amount: 1000, percentage: 10 },
        ],
        creditScore: 590,
        recommendedEmi: [3000, 4000],
        riskLevel: 'Moderate',
        riskText: 'Harvest season starts; normal repayment capacity.',
      },
      {
        month: 'Feb',
        income: 6000,
        predictedIncome: 6500,
        fss: 40,
        spending: [
          { category: 'Essential', amount: 5200, percentage: 87 },
          { category: 'Discretionary', amount: 6000 * 0.1, percentage: 10 },
          { category: 'Savings', amount: 200, percentage: 3 },
        ],
        creditScore: 585,
        recommendedEmi: [1800, 2400],
        riskLevel: 'High',
        riskText: 'Severe cold wave delays crop harvesting schedules.',
      },
      {
        month: 'Mar',
        income: 11000,
        predictedIncome: 10000,
        fss: 52,
        spending: [
          { category: 'Essential', amount: 7200, percentage: 65 },
          { category: 'Discretionary', amount: 2300, percentage: 21 },
          { category: 'Savings', amount: 1500, percentage: 14 },
        ],
        creditScore: 592,
        recommendedEmi: [3300, 4400],
        riskLevel: 'Moderate',
        riskText: 'Strong market demand during spring harvest cycles.',
      },
      {
        month: 'Apr',
        income: 7000,
        predictedIncome: 7500,
        fss: 43,
        spending: [
          { category: 'Essential', amount: 5800, percentage: 83 },
          { category: 'Discretionary', amount: 800, percentage: 11 },
          { category: 'Savings', amount: 400, percentage: 6 },
        ],
        creditScore: 588,
        recommendedEmi: [2100, 2800],
        riskLevel: 'High',
        riskText: 'Unseasonal rains disrupt local warehouse distributions.',
      },
      {
        month: 'May',
        income: 13000,
        predictedIncome: 12000,
        fss: 55,
        spending: [
          { category: 'Essential', amount: 7500, percentage: 58 },
          { category: 'Discretionary', amount: 3500, percentage: 27 },
          { category: 'Savings', amount: 2000, percentage: 15 },
        ],
        creditScore: 595,
        recommendedEmi: [3900, 5200],
        riskLevel: 'Low',
        riskText: 'High yield sales; significant capital savings reserve.',
      },
      {
        month: 'Jun',
        income: 9000,
        predictedIncome: 9500,
        fss: 46,
        spending: [
          { category: 'Essential', amount: 6800, percentage: 76 },
          { category: 'Discretionary', amount: 1700, percentage: 19 },
          { category: 'Savings', amount: 500, percentage: 5 },
        ],
        creditScore: 590,
        recommendedEmi: [2700, 3600],
        riskLevel: 'Moderate',
        riskText: 'Seasonal transition; critical boundary checks active.',
      },
    ],
  },
];
