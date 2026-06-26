import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock, TrendingUp, DollarSign, Users, ChevronRight, CheckCircle2 } from 'lucide-react';
import Button from '@/src/components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { month: 'Month 1', leads: 20, revenue: 5000 },
  { month: 'Month 2', leads: 45, revenue: 12000 },
  { month: 'Month 3', leads: 90, revenue: 25000 },
  { month: 'Month 4', leads: 140, revenue: 45000 },
  { month: 'Month 5', leads: 210, revenue: 75000 },
  { month: 'Month 6', leads: 320, revenue: 120000 },
];

export default function ROICalculator() {
  const [isLocked, setIsLocked] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');
  
  // Customizable Inputs
  const [newPatients, setNewPatients] = useState(3);
  const [patientValue, setPatientValue] = useState(500);
  const [affiliateIncome, setAffiliateIncome] = useState(200); 
  const [amoFee, setAmoFee] = useState(1000);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'OMA') {
      setIsLocked(false);
      setError('');
    } else {
      setError('Access restricted to qualified partners.');
      setTimeout(() => setError(''), 3000);
    }
  };

  // Dynamic Calculations (Simulating growth with a 20% monthly increase)
  const leadsData = Array.from({ length: 6 }, (_, i) => {
    const month = i + 1;
    // 20% monthly growth multiplier for volume (patients)
    const growthMultiplier = Math.pow(1.20, i);
    
    const monthlyPatientsRaw = newPatients * growthMultiplier;
    const patientRevenue = monthlyPatientsRaw * patientValue;
    const totalRevenue = patientRevenue + affiliateIncome;
    const netProfit = totalRevenue - amoFee;

    return { 
      month: `M${month}`, 
      leads: Math.round(monthlyPatientsRaw), 
      revenue: Math.round(totalRevenue),
      profit: Math.round(netProfit)
    };
  });

  const baseMonth = leadsData[0];
  const finalMonth = leadsData[5];
  const annualNetProfit = baseMonth.profit * 12;
  const roi = ((baseMonth.profit / amoFee) * 100).toFixed(0);

  return (
    <section id="calculator" className="py-32 bg-[var(--color-bg-soft)] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-[0.3em] text-primary-purple font-bold mb-4">Elite Tooling</h2>
          <h3 className="text-4xl lg:text-5xl font-bold font-display tracking-tight mb-6">
            Private Profit Projection
          </h3>
        </div>

        <div className="max-w-7xl mx-auto relative min-h-[600px]">
          <AnimatePresence mode="wait">
            {isLocked ? (
              <motion.div
                key="locked"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="glass-card rounded-[40px] p-12 text-center flex flex-col items-center justify-center border-white/40 shadow-2xl relative z-10"
              >
                <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl rounded-[40px] -z-10" />
                
                <div className="w-24 h-24 bg-lavender/30 rounded-full flex items-center justify-center text-primary-purple mb-8 relative">
                    <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-primary-purple/10 rounded-full blur-xl" 
                    />
                    <Lock className="w-10 h-10 relative z-10" />
                </div>
                
                <h4 className="text-3xl font-bold mb-4 tracking-tight">Unlock Your Private Growth Projection</h4>
                <p className="text-text-gray mb-8 max-w-lg mx-auto">
                    This calculator is reserved for qualified clinics and healthcare specialists. 
                    Please enter your private partner access code to proceed.
                </p>

                <form onSubmit={handleUnlock} className="w-full max-w-sm">
                  <div className="relative mb-4">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter Access Password"
                      className="w-full px-6 py-4 rounded-2xl border border-lavender/50 focus:border-primary-purple focus:ring-2 focus:ring-primary-purple/20 outline-none transition-all placeholder:text-text-gray/50"
                    />
                  </div>
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      className="text-red-500 text-sm mb-4 font-medium"
                    >
                      {error}
                    </motion.p>
                  )}
                  <Button type="submit" size="xl" className="w-full" icon={<ChevronRight className="w-5 h-5" />}>
                     Unlock Access
                  </Button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-[40px] p-8 md:p-12 border-primary-purple/10 shadow-3xl bg-white"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                   <div>
                      <div className="flex items-center gap-2 text-green-600 text-sm font-bold uppercase tracking-widest mb-1">
                        <Unlock className="w-4 h-4" />
                        <span>Authenticated Access</span>
                      </div>
                      <h4 className="text-3xl font-bold tracking-tight">Financial Growth Simulation</h4>
                   </div>
                   
                   <div className="flex items-center gap-4">
                     <div className="flex bg-lavender/30 p-1 rounded-2xl border border-lavender/50">
                        <button 
                          onClick={() => setCurrency('USD')}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${currency === 'USD' ? 'bg-primary-purple text-white shadow-lg' : 'text-text-gray hover:bg-lavender/50'}`}
                        >
                          USD
                        </button>
                        <button 
                          onClick={() => setCurrency('INR')}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${currency === 'INR' ? 'bg-primary-purple text-white shadow-lg' : 'text-text-gray hover:bg-lavender/50'}`}
                        >
                          INR
                        </button>
                     </div>
                     <Button variant="outline" size="sm" onClick={() => setIsLocked(true)}>
                        Lock
                     </Button>
                   </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8">
                   {/* Controls Section */}
                   <div className="lg:col-span-4 space-y-6 bg-lavender/5 p-8 rounded-[32px] border border-lavender/20">
                      <div>
                        <label className="text-[10px] font-bold text-text-gray uppercase tracking-wider block mb-2">New Target Patients/Mo</label>
                        <input 
                          type="number" 
                          value={newPatients}
                          onChange={(e) => setNewPatients(parseInt(e.target.value) || 0)}
                          className="w-full px-4 py-3 rounded-xl border border-lavender/30 text-sm focus:ring-1 focus:ring-primary-purple outline-none bg-white font-bold"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-text-gray uppercase tracking-wider block mb-2">Avg. Patient Treatment Value</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-gray font-medium">{currency === 'USD' ? '$' : '₹'}</span>
                          <input 
                            type="number" 
                            value={patientValue}
                            onChange={(e) => setPatientValue(parseInt(e.target.value) || 0)}
                            className="w-full pl-8 pr-4 py-3 rounded-xl border border-lavender/30 text-sm focus:ring-1 focus:ring-primary-purple outline-none bg-white font-bold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-text-gray uppercase tracking-wider block mb-2">Monthly Affiliate Income</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-gray font-medium">{currency === 'USD' ? '$' : '₹'}</span>
                          <input 
                            type="number" 
                            value={affiliateIncome}
                            onChange={(e) => setAffiliateIncome(parseInt(e.target.value) || 0)}
                            className="w-full pl-8 pr-4 py-3 rounded-xl border border-lavender/30 text-sm focus:ring-1 focus:ring-primary-purple outline-none bg-white font-bold"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-lavender/20">
                        <label className="text-[10px] font-bold text-primary-purple uppercase tracking-wider block mb-2">Monthly Investment (AMO Fee)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-purple font-medium">{currency === 'USD' ? '$' : '₹'}</span>
                          <input 
                            type="number" 
                            value={amoFee}
                            onChange={(e) => setAmoFee(parseInt(e.target.value) || 0)}
                            className="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-primary-purple/30 text-sm focus:ring-1 focus:ring-primary-purple outline-none bg-white font-bold"
                          />
                        </div>
                      </div>
                   </div>

                   {/* Visualization Section */}
                   <div className="lg:col-span-8 space-y-8">
                      <div className="grid md:grid-cols-2 gap-6">
                         <div className="glass-card p-8 rounded-[32px] border-primary-purple/10">
                            <div className="text-[10px] font-bold text-text-gray uppercase tracking-widest mb-2">Target Monthly Gross</div>
                            <div className="text-4xl font-display font-bold text-soft-black">
                               {currency === 'USD' ? '$' : '₹'}{baseMonth.revenue.toLocaleString()}
                            </div>
                            <div className="mt-4 text-sm text-text-gray flex items-center gap-2">
                               <Users className="w-4 h-4 text-primary-purple" />
                               <span>Includes patient conversion & authority yields</span>
                            </div>
                         </div>
                         
                         <div className="bg-primary-purple p-8 rounded-[32px] text-white">
                            <div className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-2">Net Monthly Profit</div>
                            <div className="text-4xl font-display font-bold">
                               {currency === 'USD' ? '$' : '₹'}{baseMonth.profit.toLocaleString()}
                            </div>
                            <div className="mt-4 text-sm text-white/70 flex items-center gap-2">
                               <TrendingUp className="w-4 h-4" />
                               <span>{roi}% Realized ROI</span>
                            </div>
                         </div>
                      </div>

                      <div className="h-[250px] w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={leadsData}>
                               <defs>
                                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                     <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                                     <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                                  </linearGradient>
                               </defs>
                               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9D5FF" />
                               <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 10}} />
                               <YAxis hide />
                               <Tooltip 
                                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                                  formatter={(value: any) => [`${currency === 'USD' ? '$' : '₹'}${value.toLocaleString()}`, 'Projected Net Profit']}
                                />
                               <Area type="monotone" dataKey="profit" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                            </AreaChart>
                         </ResponsiveContainer>
                      </div>

                      <div className="pt-8 border-t border-lavender/20 flex flex-col md:flex-row justify-between items-center bg-primary-purple/5 p-8 rounded-[40px] gap-8">
                         <div>
                            <div className="text-xs font-bold text-text-gray uppercase tracking-widest mb-1">Projected Annual Net Wealth Added</div>
                            <div className="text-5xl font-display font-bold text-primary-purple">
                               {currency === 'USD' ? '$' : '₹'}{annualNetProfit.toLocaleString()}
                            </div>
                         </div>
                         <Button variant="primary" size="xl" className="w-full md:w-auto shadow-2xl">
                            Secure Private Audit
                         </Button>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Background visuals to hint at calculator */}
          {isLocked && (
            <div className="absolute inset-0 -z-0 opacity-10 pointer-events-none blur-sm scale-110">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={leadsData}>
                     <Area type="monotone" dataKey="revenue" stroke="#7C3AED" fill="#7C3AED" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
