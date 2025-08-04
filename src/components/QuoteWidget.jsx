import React, { useState } from 'react';

const quotes = [
  { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Do not watch the clock. Do what it does. Keep going.", author: "Sam Levenson" },
  { content: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { content: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
];

const QuoteWidget = ({ onRemove }) => {
  const [index, setIndex] = useState(Math.floor(Math.random() * quotes.length));

  const nextQuote = () => {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === index);
    setIndex(newIndex);
  };

  const quote = quotes[index];

  return (
    <div className="widget">
      <h3>Quote</h3>
      <p>"{quote.content}"</p>
      <p>- {quote.author}</p>
      <button onClick={nextQuote}>Next Quote</button>
      <button onClick={onRemove}>Remove</button>
    </div>
  );
};

export default QuoteWidget;
