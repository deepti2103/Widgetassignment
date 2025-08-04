import React from 'react';

const AddWidgetModal = ({ onSelect, onClose }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Select a Widget</h2>
        <div className="widget-options">
          <button onClick={() => onSelect('weather')}>Weather</button>
          <button onClick={() => onSelect('quote')}>Quote</button>
          
        </div>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default AddWidgetModal;
