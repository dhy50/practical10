import React, { useState, useEffect } from 'react';

/**
 * DigitalClock Component
 * Demonstrates:
 * 1. Functional Components
 * 2. useState Hook (storing current time and 12/24 hour format preference)
 * 3. useEffect Hook & Component Lifecycle (setting up setInterval on mount & cleanup on unmount)
 * 4. JSX rendering of a live updating clock
 */
function DigitalClock() {
  // 1. State for managing current time object
  const [time, setTime] = useState(new Date());
  // 2. State for 12-hour / 24-hour format toggle
  const [is12HourFormat, setIs12HourFormat] = useState(true);

  // 3. useEffect Hook for side-effects & lifecycle management
  useEffect(() => {
    // Mount phase: Start 1-second interval timer
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Unmount phase: Cleanup function to clear interval and prevent memory leaks
    return () => {
      clearInterval(intervalId);
    };
  }, []); // Empty dependency array -> Effect runs once on component mount

  // Helper functions to format time digits with leading zeros
  const formatDigit = (number) => (number < 10 ? `0${number}` : `${number}`);

  // Format Hours
  const getHours = () => {
    let hours = time.getHours();
    if (is12HourFormat) {
      hours = hours % 12 || 12; // Convert 0 to 12 for 12-hour format
    }
    return formatDigit(hours);
  };

  // Format Minutes & Seconds
  const minutes = formatDigit(time.getMinutes());
  const seconds = formatDigit(time.getSeconds());
  const ampm = time.getHours() >= 12 ? 'PM' : 'AM';

  // Format Date String
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = time.toLocaleDateString('en-US', options);

  return (
    <div className="clock-card">
      <div className="clock-header">
        <h1 className="clock-title">Live Digital Clock</h1>
        <p className="clock-subtitle">Demonstrating useEffect Hook & Component Lifecycle</p>
      </div>

      {/* Main Digital Time Display */}
      <div className="digital-display">
        <div className="time-digits-container">
          <span className="digit-box">{getHours()}</span>
          <span className="digit-colon">:</span>
          <span className="digit-box">{minutes}</span>
          <span className="digit-colon">:</span>
          <span className="digit-box seconds">{seconds}</span>
        </div>

        {/* AM/PM Indicator (Conditional Rendering for 12-hour mode) */}
        {is12HourFormat && (
          <span className={`ampm-badge ${ampm.toLowerCase()}`}>{ampm}</span>
        )}
      </div>

      {/* Live Date Card */}
      <div className="date-display">
        <span className="calendar-icon">📅</span>
        <span className="date-text">{formattedDate}</span>
      </div>

      {/* Format Toggle Button (Event Handling) */}
      <div className="clock-controls">
        <button 
          type="button" 
          className="format-toggle-btn"
          onClick={() => setIs12HourFormat(prev => !prev)}
        >
          Switch to {is12HourFormat ? '24-Hour' : '12-Hour'} Format
        </button>
      </div>
    </div>
  );
}

export default DigitalClock;
