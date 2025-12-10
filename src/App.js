import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // Convert to seconds
  const [isRunning, setIsRunning] = useState(false);
  const [currentSession, setCurrentSession] = useState('Session'); // 'Session' or 'Break'
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // Format time in mm:ss
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Play beep sound
  const playBeep = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  // Handle break decrement
  const handleBreakDecrement = () => {
    if (breakLength > 1 && !isRunning) {
      setBreakLength(breakLength - 1);
    }
  };

  // Handle break increment
  const handleBreakIncrement = () => {
    if (breakLength < 60 && !isRunning) {
      setBreakLength(breakLength + 1);
    }
  };

  // Handle session decrement
  const handleSessionDecrement = () => {
    if (sessionLength > 1 && !isRunning) {
      setSessionLength(sessionLength - 1);
      setTimeLeft((sessionLength - 1) * 60);
    }
  };

  // Handle session increment
  const handleSessionIncrement = () => {
    if (sessionLength < 60 && !isRunning) {
      setSessionLength(sessionLength + 1);
      setTimeLeft((sessionLength + 1) * 60);
    }
  };

  // Start/Pause timer
  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  // Reset timer
  const handleReset = () => {
    setIsRunning(false);
    setBreakLength(5);
    setSessionLength(25);
    setTimeLeft(25 * 60);
    setCurrentSession('Session');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  // Timer effect
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      playBeep();
      if (currentSession === 'Session') {
        setCurrentSession('Break');
        setTimeLeft(breakLength * 60);
      } else {
        setCurrentSession('Session');
        setTimeLeft(sessionLength * 60);
      }
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft, currentSession, breakLength, sessionLength]);

  // Update time left when session changes
  useEffect(() => {
    if (!isRunning && currentSession === 'Session') {
      setTimeLeft(sessionLength * 60);
    } else if (!isRunning && currentSession === 'Break') {
      setTimeLeft(breakLength * 60);
    }
  }, [sessionLength, breakLength, currentSession, isRunning]);

  return (
    <div className="App">
      <h1>25 + 5 Clock</h1>
      
      {/* Break Length Section */}
      <div className="break-length">
        <h2 id="break-label">Break Length</h2>
        <div className="controls">
          <button 
            id="break-decrement" 
            onClick={handleBreakDecrement}
            disabled={isRunning}
          >
            -
          </button>
          <span id="break-length">{breakLength}</span>
          <button 
            id="break-increment" 
            onClick={handleBreakIncrement}
            disabled={isRunning}
          >
            +
          </button>
        </div>
      </div>

      {/* Session Length Section */}
      <div className="session-length">
        <h2 id="session-label">Session Length</h2>
        <div className="controls">
          <button 
            id="session-decrement" 
            onClick={handleSessionDecrement}
            disabled={isRunning}
          >
            -
          </button>
          <span id="session-length">{sessionLength}</span>
          <button 
            id="session-increment" 
            onClick={handleSessionIncrement}
            disabled={isRunning}
          >
            +
          </button>
        </div>
      </div>

      {/* Timer Section */}
      <div className="timer">
        <h2 id="timer-label">{currentSession}</h2>
        <div id="time-left">{formatTime(timeLeft)}</div>
        <div className="timer-controls">
          <button id="start_stop" onClick={handleStartStop}>
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button id="reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      {/* Audio element for beep */}
      <audio
        id="beep"
        ref={audioRef}
        src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmAcADWH0fPTgjAIGGG57OiYFgk"
        preload="auto"
      />
    </div>
  );
}

export default App;
