import React from 'react';
import { useBudget } from '../context/BudgetContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';

const Statistics = () => {
  const { stats, categories, selectedDate, currentMonthTransactions, nextMonth, prevMonth } = useBudget();

  // Prepare data for PieChart
  const pieData = Object.keys(stats.categoryTotals).map(catId => {
    const category = categories.find(c => c.id === catId);
    return {
      name: category ? category.name : 'Inne',
      value: stats.categoryTotals[catId],
      color: category ? category.color : '#888'
    };
  }).filter(data => data.value > 0).sort((a, b) => b.value - a.value);

  // Prepare data for BarChart (expenses by day in current month)
  const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();
  const barData = Array.from({ length: daysInMonth }, (_, i) => ({ day: i + 1, expense: 0 }));
  
  currentMonthTransactions.forEach(tx => {
    if (tx.type === 'expense') {
      const day = new Date(tx.date).getDate();
      barData[day - 1].expense += tx.amount;
    }
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel" style={{ padding: '8px 12px', background: 'rgba(15, 17, 26, 0.9)' }}>
          <p style={{ margin: 0, fontWeight: 'bold' }}>{payload[0].name || payload[0].payload.day}</p>
          <p style={{ margin: 0, color: payload[0].payload.color || 'var(--primary)' }}>
            {payload[0].value.toFixed(2)} PLN
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="fade-in main-content">
      <h1 style={{ marginBottom: '1.5rem' }}>Statystyki</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', background: 'var(--bg-panel)', padding: '12px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
        <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={prevMonth}>&lt;</button>
        <strong style={{ textTransform: 'capitalize' }}>{format(selectedDate, 'MMM yyyy', { locale: pl })}</strong>
        <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={nextMonth}>&gt;</button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>Wydatki według kategorii</h3>
        
        {pieData.length > 0 ? (
          <div style={{ height: '250px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Brak danych w tym miesiącu.</p>
        )}
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>Wydatki na przestrzeni miesiąca</h3>
        <div style={{ height: '200px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} interval={4} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="expense" fill="url(#colorPrimary)" radius={[4, 4, 0, 0]} />
              <defs>
                <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
    </div>
  );
};

export default Statistics;
