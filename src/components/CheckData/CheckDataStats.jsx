import React from 'react';
import './CheckDataStats.css';

const CheckDataStats = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="check-data-stats loading">
        <p>กำลังโหลดสถิติ...</p>
      </div>
    );
  }

  if (!stats || !stats.success) {
    return null;
  }

  const { total, stats: unitStats } = stats;

  // แปลง object เป็น array และเรียงลำดับ
  const sortedUnits = Object.entries(unitStats).sort((a, b) => {
    // เรียงตามหน่วยที่
    const unitA = a[0].match(/\d+/);
    const unitB = b[0].match(/\d+/);
    if (unitA && unitB) {
      return parseInt(unitA[0]) - parseInt(unitB[0]);
    }
    return a[0].localeCompare(b[0]);
  });

  return (
    <div className="check-data-stats">
      <div className="stats-header">
        <h3>📊 สถิติข้อมูล</h3>
      </div>

      <div className="stats-summary">
        <div className="stats-total">
          <div className="total-icon">👥</div>
          <div className="total-info">
            <span className="total-label">จำนวนทั้งหมด</span>
            <span className="total-value">{total}</span>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {sortedUnits.map(([unit, count]) => (
          <div key={unit} className="stat-item">
            <div className="stat-unit">{unit}</div>
            <div className="stat-count">{count} คน</div>
            <div className="stat-bar">
              <div 
                className="stat-bar-fill" 
                style={{ width: `${(count / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckDataStats;