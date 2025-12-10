import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import './styles/App.css';
import { searchCBO } from './services/api';

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await searchCBO(query);
      setResults(data);
    } catch (err) {
      setError('Erro ao buscar dados. Tente novamente.');
      console.error('Erro na busca:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>PESQUISA - CBO</h1>
        <p className="subtitle">Classificação Brasileira de Ocupações</p>
      </header>
      
      <main className="app-main">
        <div className="search-section">
          <SearchBar onSearch={handleSearch} loading={loading} />
          {error && <div className="error-message">{error}</div>}
        </div>
        
        <div className="results-section">
          <ResultsList results={results} loading={loading} />
        </div>
      </main>
      
      <footer className="app-footer">
        <p>Sistema integrado com Flask, PostgreSQL e Solr</p>
      </footer>
    </div>
  );
}

export default App;