import { useState } from 'react';

export default function InputBox({ onSubmit, isLoading, error }) {
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (!input.trim()) return;
    
    let dataArray = [];
    try {
      const parsed = JSON.parse(input);
      if (parsed.data && Array.isArray(parsed.data)) {
        dataArray = parsed.data;
      } else if (Array.isArray(parsed)) {
        dataArray = parsed;
      } else {
        throw new Error();
      }
    } catch (e) {
      dataArray = input.split(/,|\n/)
        .map(s => s.trim().replace(/["']/g, ''))
        .filter(s => s.length > 0);
    }
    
    onSubmit(dataArray);
  };

  return (
    <div className="card full-width">
      <h2 className="card-title">Input Hierarchy</h2>
      <textarea
        className="input-area"
        placeholder='A->B, A->C, B->D&#10;or&#10;A->B&#10;A->C&#10;B->D'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      
      {error && <div className="error-text">{error}</div>}
      
      <button 
        className="btn" 
        onClick={handleSubmit} 
        disabled={isLoading || !input.trim()}
      >
        {isLoading ? (
          <><span className="spinner"></span> Processing...</>
        ) : (
          'Process Hierarchy'
        )}
      </button>
    </div>
  );
}
