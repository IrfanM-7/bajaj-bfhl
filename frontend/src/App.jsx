import { useState } from 'react';
import InputBox from './components/InputBox';
import ResultCard from './components/ResultCard';
import TreeView from './components/TreeView';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (dataArray) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:3000/bfhl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: dataArray }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Hierarchy Processor</h1>
        <p>SRM Full Stack Engineering Challenge</p>
      </header>

      <div className="results-grid">
        <InputBox onSubmit={handleSubmit} isLoading={loading} error={error} />

        {result && (
          <>
            <ResultCard title="Summary" className="full-width">
              <div className="summary-grid">
                <div className="summary-stat">
                  <div className="stat-label">Total Trees</div>
                  <div className="stat-value">{result.summary.total_trees}</div>
                </div>
                <div className="summary-stat">
                  <div className="stat-label">Total Cycles</div>
                  <div className="stat-value" style={{ color: result.summary.total_cycles > 0 ? '#ef4444' : '#3b82f6' }}>
                    {result.summary.total_cycles}
                  </div>
                </div>
                <div className="summary-stat">
                  <div className="stat-label">Largest Root</div>
                  <div className="stat-value">{result.summary.largest_tree_root || '-'}</div>
                </div>
              </div>
            </ResultCard>

            <ResultCard title="Hierarchies" className="full-width">
              <TreeView hierarchies={result.hierarchies} />
            </ResultCard>

            {result.invalid_entries?.length > 0 && (
              <ResultCard title="Invalid Entries">
                <ul className="list">
                  {result.invalid_entries.map((entry, i) => (
                    <li key={i} className="list-item invalid">{entry}</li>
                  ))}
                </ul>
              </ResultCard>
            )}

            {result.duplicate_edges?.length > 0 && (
              <ResultCard title="Duplicate Edges">
                <ul className="list">
                  {result.duplicate_edges.map((edge, i) => (
                    <li key={i} className="list-item duplicate">{edge}</li>
                  ))}
                </ul>
              </ResultCard>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
