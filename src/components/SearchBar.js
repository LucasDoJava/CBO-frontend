import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { ThreeDots } from 'react-loader-spinner';

const SearchBar = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite o nome da profissão, código CBO ou palavra-chave..."
            className="search-input"
            disabled={loading}
          />
          <button
            type="submit"
            className="search-button"
            disabled={loading || !query.trim()}
          >
            {loading ? (
              <ThreeDots
                height="20"
                width="40"
                radius="9"
                color="#fff"
                ariaLabel="loading"
              />
            ) : (
              'Pesquisar'
            )}
          </button>
        </div>
        
        <div className="search-tips">
          <small>Exemplos: "enfermeiro", "231205", "engenharia civil"</small>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;