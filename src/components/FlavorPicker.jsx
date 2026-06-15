import { favoriteFlavors, flavorCats, flavorStyleVars, recentFlavors } from '../data/flavorTaxonomy.js';
import { FlavorChip } from './FlavorChip.jsx';

export function FlavorPicker({ state, selectedFlavors, onClose, onSearch, onCategory, onSubcategory, onToggleFlavor, onSetIntensity, onRemoveFlavor }) {
  const cats = Object.keys(flavorCats);
  const subcats = state.category ? Object.keys(flavorCats[state.category]) : [];
  const allFlavors = Object.values(flavorCats).flatMap((category) => Object.values(category).flat());
  let items = [];

  if (state.category) {
    const category = flavorCats[state.category];
    items = state.subcategory ? category[state.subcategory] : Object.values(category).flat();
  }
  if (state.search) {
    items = allFlavors.filter((flavor) => flavor.toLowerCase().includes(state.search.toLowerCase()));
  }

  const selectedMap = new Map(selectedFlavors.map((flavor) => [flavor.name, flavor]));
  const row = (name) => {
    const selected = selectedMap.get(name);
    return (
      <div className={`flavor-row ${selected ? 'selected' : ''}`} key={name} style={flavorStyleVars(name)}>
        <button className="check" type="button" onClick={() => onToggleFlavor(name)} aria-label={`Toggle ${name}`}>
          {selected && '✓'}
        </button>
        <button className="flavor-name" type="button" onClick={() => onToggleFlavor(name)}>
          <i className="flavor-dot" aria-hidden="true" />
          <span>{name}</span>
        </button>
        {selected && (
          <div className="intensity-buttons">
            {[1, 2, 3].map((dot) => (
              <button key={dot} className={dot <= selected.intensity ? 'on' : ''} type="button" onClick={() => onSetIntensity(name, dot)}>{dot}</button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="sheet-backdrop" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <section className="flavor-sheet">
        <div className="grabber" />
        <div className="sheet-head">
          <div>
            <h2>{state.category ? state.subcategory ? `${state.category} · ${state.subcategory}` : state.category : 'Flavor Notes'}</h2>
            {selectedFlavors.length > 0 && <p>{selectedFlavors.length} selected</p>}
          </div>
          <button type="button" onClick={onClose}>Done</button>
        </div>
        <div className="search-box">
          <span>⌕</span>
          <input value={state.search} onChange={(event) => onSearch(event.target.value)} placeholder="Search flavors..." />
        </div>
        {!state.search && (
          <div className="h-scroll">
            <button className={!state.category ? 'selected' : ''} type="button" onClick={() => onCategory(null)}>All</button>
            {cats.map((cat) => <button key={cat} className={state.category === cat ? 'selected' : ''} type="button" onClick={() => onCategory(cat)}>{cat}</button>)}
          </div>
        )}
        {state.category && !state.search && (
          <div className="h-scroll small">
            {subcats.map((sub) => <button key={sub} className={state.subcategory === sub ? 'selected amber' : ''} type="button" onClick={() => onSubcategory(state.subcategory === sub ? null : sub)}>{sub}</button>)}
          </div>
        )}
        {selectedFlavors.length > 0 && (
          <div className="selected-flavors">
            {selectedFlavors.map((flavor) => <FlavorChip key={flavor.name} flavor={flavor} onRemove={() => onRemoveFlavor(flavor.name)} />)}
          </div>
        )}
        <div className="flavor-list">
          {!state.category && !state.search ? (
            <>
              <div className="section-label">Recent</div>
              {recentFlavors.map(row)}
              <div className="section-label spaced">Favorites</div>
              {favoriteFlavors.map(row)}
            </>
          ) : (
            items.map(row)
          )}
        </div>
      </section>
    </div>
  );
}
