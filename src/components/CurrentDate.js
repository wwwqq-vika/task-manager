import React, { useState, useEffect } from 'react';

function CurrentDate() {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = () => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };
    return currentDate.toLocaleDateString('ru-RU', options);
  };

  return (
    <div className="current-date">
      <span className="date-icon">📅</span>
      <span className="date-text">{formatDate()}</span>
    </div>
  );
}

export default CurrentDate;