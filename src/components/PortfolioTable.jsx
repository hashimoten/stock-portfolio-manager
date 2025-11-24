import React, { useState } from 'react';

const PortfolioTable = ({ data }) => {
    const [sortConfig, setSortConfig] = useState({ key: 'code', direction: 'ascending' });

    const sortedData = [...data].sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
    });

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const formatCurrency = (num) => {
        return new Intl.NumberFormat('ja-JP').format(num);
    };

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th onClick={() => requestSort('code')}>コード</th>
                        <th onClick={() => requestSort('name')}>銘柄名</th>
                        <th onClick={() => requestSort('quantity')} className="text-right">保有数</th>
                        <th onClick={() => requestSort('avgPrice')} className="text-right">平均取得価額</th>
                        <th onClick={() => requestSort('currentPrice')} className="text-right">現在値</th>
                        <th onClick={() => requestSort('pl')} className="text-right">損益</th>
                        <th onClick={() => requestSort('totalDividend')} className="text-right">配当金</th>
                        <th onClick={() => requestSort('yield')} className="text-right">利回り</th>
                        <th onClick={() => requestSort('yoc')} className="text-right">YOC</th>
                        <th onClick={() => requestSort('currentValue')} className="text-right">評価額</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedData.map((item) => (
                        <tr key={item.id}>
                            <td>{item.code}</td>
                            <td>
                                <a
                                    href={`https://kabutan.jp/stock/?code=${item.code}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="stock-link"
                                >
                                    {item.name}
                                </a>
                            </td>
                            <td className="text-right">{item.quantity}</td>
                            <td className="text-right">{formatCurrency(item.avgPrice)}</td>
                            <td className="text-right">{formatCurrency(item.currentPrice)}</td>
                            <td className={`text-right ${item.pl >= 0 ? 'text-green' : 'text-red'}`}>
                                {formatCurrency(item.pl)}
                            </td>
                            <td className="text-right">{formatCurrency(item.totalDividend)}</td>
                            <td className="text-right">{item.yield ? item.yield.toFixed(2) + '%' : '-'}</td>
                            <td className="text-right">{item.yoc ? item.yoc.toFixed(2) + '%' : '-'}</td>
                            <td className="text-right">{formatCurrency(item.currentValue)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PortfolioTable;
