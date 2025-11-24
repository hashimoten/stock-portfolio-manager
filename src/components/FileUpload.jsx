import React, { useCallback, useState } from 'react';
import Papa from 'papaparse';
import { Upload } from 'lucide-react';

const FileUpload = ({ onDataLoaded }) => {
    const [encoding, setEncoding] = useState('UTF-8');

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            encoding: encoding,
            complete: (results) => {
                const parsedData = processData(results.data);
                if (parsedData.length === 0) {
                    // Debugging: Get headers from the first row of meta or data
                    const firstRow = results.data[0];
                    const headers = firstRow ? Object.keys(firstRow).join(', ') : 'No headers found';

                    alert(`有効なデータが見つかりませんでした。\n\n検出されたヘッダー:\n${headers}\n\n・文字コード: ${encoding}\n・期待するヘッダー: 銘柄コード`);
                    return;
                }
                onDataLoaded(parsedData);
            },
            error: (error) => {
                console.error('Error parsing CSV:', error);
                alert('CSVの読み込みに失敗しました。');
            }
        });
    };

    const processData = (data) => {
        return data.map((row, index) => {
            // Helper to parse numbers (remove commas, handle % etc)
            const parseNum = (val) => {
                if (!val) return 0;
                if (typeof val === 'number') return val;
                return parseFloat(val.replace(/,/g, '').replace('%', ''));
            };

            return {
                id: `${row['銘柄コード']}-${index}-${Date.now()}`, // Unique ID
                code: row['銘柄コード'],
                name: row['銘柄名'],
                quantity: parseNum(row['保有数量']),
                avgPrice: parseNum(row['平均取得単価']),
                currentPrice: parseNum(row['現在値']),
                dividendPerShare: parseNum(row['(株探) 現在の1株配当金']),
                totalDividend: parseNum(row['合計配当金']),
                currentValue: parseNum(row['評価額']),
                totalCost: parseNum(row['取得総額']),
                yield: parseNum(row['現在配当利回り']),
                yoc: parseNum(row['YOC (Yield on Cost)']),
                // Calculate P/L if not present or just for safety
                pl: parseNum(row['評価額']) - parseNum(row['取得総額'])
            };
        }).filter(item => item.code); // Filter out empty rows
    };

    return (
        <div className="file-upload-container">
            <div className="upload-box">
                <Upload size={48} className="upload-icon" />
                <h3>ポートフォリオCSVをアップロード</h3>
                <p>スプレッドシートからエクスポートしたCSVファイルを選択してください</p>

                <div style={{ margin: '1rem 0', textAlign: 'left', display: 'inline-block' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={encoding === 'Shift-JIS'}
                            onChange={(e) => setEncoding(e.target.checked ? 'Shift-JIS' : 'UTF-8')}
                        />
                        <span>Shift-JISで読み込む (Excelから直接保存した場合など)</span>
                    </label>
                </div>

                <div>
                    <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileUpload}
                        className="file-input"
                    />
                </div>
            </div>
        </div>
    );
};

export default FileUpload;
