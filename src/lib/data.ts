export const user = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
};

export const overview = {
  totalValue: 125345.89,
  todayChange: 782.45,
  todayChangePercent: 0.63,
  totalGain: 25345.89,
  totalGainPercent: 25.35,
};

export const performanceData = [
  { date: 'Jan 23', value: 100000 },
  { date: 'Feb 23', value: 102000 },
  { date: 'Mar 23', value: 105000 },
  { date: 'Apr 23', value: 103500 },
  { date: 'May 23', value: 108700 },
  { date: 'Jun 23', value: 110200 },
  { date: 'Jul 23', value: 112300 },
  { date: 'Aug 23', value: 115000 },
  { date: 'Sep 23', value: 113400 },
  { date: 'Oct 23', value: 118800 },
  { date: 'Nov 23', value: 122500 },
  { date: 'Dec 23', value: 125345.89 },
];

export const allocationData = [
  { name: 'Stocks', value: 75207.53, fill: 'hsl(var(--chart-1))' },
  { name: 'ETFs', value: 31336.47, fill: 'hsl(var(--chart-2))' },
  { name: 'Bonds', value: 12534.59, fill: 'hsl(var(--chart-3))' },
  { name: 'Cash', value: 6267.3, fill: 'hsl(var(--chart-5))' },
];

export const holdings = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    shares: 50,
    price: 175.2,
    value: 8760,
    change: 1.5,
    changePercent: 0.86,
  },
  {
    symbol: 'VOO',
    name: 'Vanguard S&P 500 ETF',
    shares: 30,
    price: 450.75,
    value: 13522.5,
    change: -2.1,
    changePercent: -0.46,
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    shares: 25,
    price: 250.0,
    value: 6250,
    change: 5.2,
    changePercent: 2.12,
  },
  {
    symbol: 'BND',
    name: 'Vanguard Total Bond Market ETF',
    shares: 100,
    price: 72.5,
    value: 7250,
    change: 0.1,
    changePercent: 0.14,
  },
    {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shares: 15,
    price: 140.3,
    value: 2104.5,
    change: -0.75,
    changePercent: -0.53,
  },
];

export const transactions = [
  {
    date: '2023-11-15',
    type: 'Buy',
    asset: 'AAPL',
    shares: 10,
    price: 170.1,
    total: 1701.0,
  },
  {
    date: '2023-11-10',
    type: 'Sell',
    asset: 'TSLA',
    shares: 5,
    price: 260.5,
    total: 1302.5,
  },
  {
    date: '2023-11-05',
    type: 'Dividend',
    asset: 'VOO',
    shares: null,
    price: null,
    total: 45.75,
  },
  {
    date: '2023-10-28',
    type: 'Buy',
    asset: 'BND',
    shares: 20,
    price: 72.1,
    total: 1442.0,
  },
    {
    date: '2023-10-20',
    type: 'Buy',
    asset: 'GOOGL',
    shares: 5,
    price: 135.8,
    total: 679.0,
  },
];


export const driftAnalysisData = {
    previousAllocation: {
        "Stocks": 55,
        "ETFs": 25,
        "Bonds": 15,
        "Cash": 5
    },
    currentAllocation: {
        "Stocks": 60,
        "ETFs": 25,
        "Bonds": 10,
        "Cash": 5
    },
    driftThreshold: 0.05
}
