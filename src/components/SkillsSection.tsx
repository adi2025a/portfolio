import React, { useState } from 'react';
import { skills } from '../data';
import { Search, X, Cpu } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const totalSkillsCount = skills.reduce((acc, cat) => acc + cat.items.length, 0);

  const query = searchQuery.toLowerCase().trim();

  const filteredCategories = skills
    .map((category) => {
      if (!query) return category;
      const matchedItems = category.items.filter((item) =>
        item.toLowerCase().includes(query)
      );
      return {
        ...category,
        items: matchedItems,
      };
    })
    .filter((cat) => cat.items.length > 0);

  return (
    <section id="skills" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">05</span>
            <span className="kicker-line" />
            <span className="kicker-label">TECHNICAL COMPETENCY</span>
          </div>
          <h2 className="section-heading">Skills Matrix</h2>
          <p className="section-subheading">
            Proficiencies across Generative AI, machine learning theory, deep learning models, and MLOps tooling.
          </p>
        </div>

        {/* Search & Stats Bar */}
        <div className="skills-toolbar">
          <div className="skills-search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search skill (e.g., LangChain, PyTorch, FAISS, Docker)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="skills-search-input"
              aria-label="Filter skills"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="skills-count-pill">
            <Cpu size={14} />
            <span>
              {query
                ? `Showing ${filteredCategories.reduce((acc, c) => acc + c.items.length, 0)} results`
                : `${totalSkillsCount} Verified Proficiencies`}
            </span>
          </div>
        </div>

        {/* Skills Categories Grid */}
        <div className="skills-grid">
          {filteredCategories.map((category, catIdx) => (
            <div key={catIdx} className="skill-category-card">
              <div className="category-header">
                <div className="category-title-wrap">
                  <span className="category-bullet" />
                  <h3 className="category-title">{category.category}</h3>
                </div>
                <span className="category-badge">{category.items.length}</span>
              </div>

              <div className="skill-items-wrap">
                {category.items.map((item, itemIdx) => (
                  <span key={itemIdx} className="skill-item-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="skills-empty-state">
              <p>No skills matched your filter "{searchQuery}".</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSearchQuery('')}
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
