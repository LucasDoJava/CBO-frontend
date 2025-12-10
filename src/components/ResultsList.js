import React from 'react';
import { ThreeDots } from 'react-loader-spinner';
import { FaBriefcase, FaCode, FaFileAlt } from 'react-icons/fa';

const ResultsList = ({ results, loading }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <ThreeDots
          height="80"
          width="80"
          radius="9"
          color="#4fa94d"
          ariaLabel="carregando"
        />
        <p>Buscando na base de dados...</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="empty-results">
        <FaSearch className="empty-icon" />
        <h3>Nenhum resultado encontrado</h3>
        <p>Digite um termo de pesquisa para encontrar ocupações CBO</p>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>
          <FaBriefcase className="header-icon" />
          Resultados encontrados: {results.length}
        </h2>
      </div>
      
      <div className="results-grid">
        {results.map((item) => (
          <div key={item.id || item.codigo} className="result-card">
            <div className="result-card-header">
              <h3>
                <FaBriefcase className="card-icon" />
                {item.titulo || item.ocupacao}
              </h3>
              <span className="cbo-code">
                <FaCode /> CBO: {item.codigo || item.cbo_code}
              </span>
            </div>
            
            <div className="result-card-body">
              {item.sinonimos && (
                <div className="synonyms">
                  <strong>Sinônimos:</strong> {item.sinonimos}
                </div>
              )}
              
              {item.descricao && (
                <div className="description">
                  <FaFileAlt className="desc-icon" />
                  <p>{item.descricao}</p>
                </div>
              )}
              
              {item.categoria && (
                <div className="category">
                  <strong>Categoria:</strong> {item.categoria}
                </div>
              )}
              
              {item.score && (
                <div className="relevance">
                  <strong>Relevância:</strong>
                  <div className="score-bar">
                    <div 
                      className="score-fill" 
                      style={{ width: `${Math.min(item.score * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Componente auxiliar para o ícone de busca
const FaSearch = (props) => (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 512 512"
    height="1em"
    width="1em"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"></path>
  </svg>
);

export default ResultsList;