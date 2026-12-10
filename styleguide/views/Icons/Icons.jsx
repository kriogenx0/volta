import { useState } from 'react';

import { Icon, TextBox } from '../../../components';
import { aliasesOf, iconNames } from '../../../components/Icon/lucideIcons';

import './Icons.scss';

// Every icon Icon draws by name, searchable by any of its names; picking one shows how to use it.
const matches = (name, query) => [name, ...aliasesOf(name)].some((each) => each.includes(query));

const Icons = () => {
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState(iconNames[0]);
  const trimmed = query.trim().toLowerCase();
  const shown = trimmed ? iconNames.filter((name) => matches(name, trimmed)) : iconNames;
  const aliases = aliasesOf(chosen);

  return (
    <div className="view-icons">
      <div className="icons-hero">
        <h1>Icons</h1>
        <p>
          Icons come from <a href="https://lucide.dev">Lucide</a> (ISC licence) and are drawn as inline SVG,
          so they need no font and take the colour and size of the text around them. Any other Lucide icon
          can be passed to <code>Icon</code> as its node: <code>{"import { Rocket } from 'lucide'; <Icon type={Rocket} />"}</code>.
        </p>
      </div>

      <TextBox
        type="search"
        aria-label="Search icons"
        placeholder="Search icons"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => { if (event.key === 'Escape') setQuery(''); }}
      />
      <p className="icons-count" role="status">{shown.length} of {iconNames.length} icons</p>

      {shown.length === 0 ? (
        <p className="icons-empty">No icons match &ldquo;{query.trim()}&rdquo;.</p>
      ) : (
        <div className="icons-grid">
          {shown.map((name) => (
            <button
              key={name}
              type="button"
              className={`icons-tile${name === chosen ? ' icons-tile--chosen' : ''}`}
              aria-pressed={name === chosen}
              aria-label={name}
              onClick={() => setChosen(name)}
            >
              <Icon type={name} aria-hidden="true" />
              <span className="icons-tile-name">{name}</span>
            </button>
          ))}
        </div>
      )}

      <section className="icons-detail" aria-label="Chosen icon">
        <Icon type={chosen} aria-hidden="true" className="icons-detail-icon" />
        <div>
          <h3>{chosen}</h3>
          <pre><code>{`<Icon type="${chosen}" aria-hidden="true" />`}</code></pre>
          {aliases.length > 0 && <p className="icons-detail-aliases">Also: {aliases.join(', ')}</p>}
        </div>
      </section>
    </div>
  );
};

export default Icons;
