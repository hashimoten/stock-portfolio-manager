import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
    '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1',
    '#14b8a6', '#d946ef', '#e11d48', '#22c55e', '#0ea5e9'
];

const PortfolioCharts = ({ data }) => {
    // Prepare data for Asset Allocation (Current Value)
    const assetData = data
        .map(item => ({ name: item.name, value: item.currentValue }))
        .sort((a, b) => b.value - a.value);

    // Prepare data for Dividend Allocation (Total Dividend)
    const dividendData = data
        .map(item => ({ name: item.name, value: item.totalDividend }))
        .sort((a, b) => b.value - a.value);

    // Calculate totals for percentage calculation
    const totalAssetValue = assetData.reduce((sum, item) => sum + item.value, 0);
    const totalDividendValue = dividendData.reduce((sum, item) => sum + item.value, 0);

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(value);
    };

    const CustomTooltip = ({ active, payload, total }) => {
        if (active && payload && payload.length) {
            const data = payload[0];
            const percent = total > 0 ? ((data.value / total) * 100).toFixed(1) : 0;

            return (
                <div className="custom-tooltip" style={{
                    backgroundColor: '#1e293b',
                    padding: '10px',
                    border: '1px solid #334155',
                    borderRadius: '8px'
                }}>
                    <p style={{ color: '#f1f5f9', margin: 0, fontWeight: 'bold' }}>{data.name}</p>
                    <p style={{ color: '#94a3b8', margin: '4px 0 0 0' }}>
                        {formatCurrency(data.value)}
                    </p>
                    <p style={{ color: '#3b82f6', margin: '4px 0 0 0', fontWeight: 'bold' }}>
                        {percent}%
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="charts-container" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
        }}>
            {/* Asset Allocation Chart */}
            <div className="card" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                <div className="card-header">
                    <span>資産構成比 (評価額)</span>
                </div>
                <div style={{ flex: 1, width: '100%', minHeight: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={assetData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {assetData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip total={totalAssetValue} />} />
                            <Legend
                                layout="vertical"
                                verticalAlign="middle"
                                align="right"
                                wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Dividend Allocation Chart */}
            <div className="card" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                <div className="card-header">
                    <span>配当構成比 (予想配当金)</span>
                </div>
                <div style={{ flex: 1, width: '100%', minHeight: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={dividendData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {dividendData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip total={totalDividendValue} />} />
                            <Legend
                                layout="vertical"
                                verticalAlign="middle"
                                align="right"
                                wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default PortfolioCharts;
