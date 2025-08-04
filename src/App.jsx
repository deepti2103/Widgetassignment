
import React, { useState } from 'react';
import WeatherWidget from './components/WeatherWidget';
import QuoteWidget from './components/QuoteWidget';
import './App.css';

const allWidgets = ['weather', 'quote'];

function App() {
  const [widgets, setWidgets] = useState([]);
  const [showAddPanel, setShowAddPanel] = useState(false);

  const addWidget = (type) => {
    if (!widgets.includes(type)) {
      setWidgets([...widgets, type]);
    }
    setShowAddPanel(false);
  };

  const removeWidget = (type) => {
    setWidgets(widgets.filter(w => w !== type));
  };

  return (
    <div className="app-container">
      <h1>My Dashboard</h1>

      <button onClick={() => setShowAddPanel(!showAddPanel)}>
        ➕ Add Widget
      </button>

      {showAddPanel && (
        <div className="widget-panel">
          <h3>Select a widget to add:</h3>
          <div className="widget-buttons">
            {allWidgets.map((w) =>
              widgets.includes(w) ? (
                <button key={w} disabled>{w.toUpperCase()} ✓</button>
              ) : (
                <button key={w} onClick={() => addWidget(w)}>{w.toUpperCase()}</button>
              )
            )}
          </div>
        </div>
      )}

      <div className="dashboard">
        {widgets.includes('weather') && (
          <WeatherWidget onRemove={() => removeWidget('weather')} />
        )}
        {widgets.includes('quote') && (
          <QuoteWidget onRemove={() => removeWidget('quote')} />
        )}
      </div>
    </div>
  );
}

export default App;
