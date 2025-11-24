import React from 'react';
import { TrendingUp, DollarSign, PieChart, Activity } from 'lucide-react';

const Dashboard = ({ data }) => {
    // Calculate totals
    const totalCost = data.reduce((sum, item) => sum + item.totalCost, 0);
    const totalValue = data.reduce((sum, item) => sum + item.currentValue, 0);
    const totalPL = totalValue - totalCost;
    const totalDividends = data.reduce((sum, item) => sum + item.totalDividend, 0);
    const dividendYield = totalValue > 0 ? (totalDividends / totalValue) * 100 : 0;
    const portfolioYoc = totalCost > 0 ? (totalDividends / totalCost) * 100 : 0;

    const formatCurrency = (num) => {
        return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(num);
    };

    return (
        <div className="dashboard">
            <div className="card">
                <div className="card-header">
                    <span>評価額合計</span>
                    <DollarSign size={20} />
                </div>
                <div className="card-value">{formatCurrency(totalValue)}</div>
                <div className="card-sub">取得総額: {formatCurrency(totalCost)}</div>
            </div>

            <div className={`card ${totalPL >= 0 ? 'positive' : 'negative'}`}>
                <div className="card-header">
                    <span>トータル損益</span>
                    <TrendingUp size={20} />
                </div>
                <div className="card-value">
                    {totalPL >= 0 ? '+' : ''}{formatCurrency(totalPL)}
                </div>
                <div className="card-sub">
                    {((totalPL / totalCost) * 100).toFixed(2)}%
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <span>年間配当金 (予想)</span>
                    <PieChart size={20} />
                </div>
                <div className="card-value">{formatCurrency(totalDividends)}</div>
            </div>

            <div className="card">
                <div className="card-header">
                    <span>配当利回り</span>
                    <Activity size={20} />
                </div>
                <div className="card-value">{dividendYield.toFixed(2)}%</div>
                <div className="card-sub">YOC: {portfolioYoc.toFixed(2)}%</div>
            </div>
        </div>
    );
};

export default Dashboard;
