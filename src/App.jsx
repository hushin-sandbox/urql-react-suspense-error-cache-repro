import { useState } from 'react';
import { Client, Provider, cacheExchange, fetchExchange } from 'urql';

import PokemonList from './PokemonList';
import Layout from './Layout';

const VALID_URL = 'https://trygql.formidable.dev/graphql/basic-pokedex';
const INVALID_URL = '/graphql';

function App() {
  const [useInvalidUrl, setUseInvalidUrl] = useState(true);

  const client = new Client({
    url: useInvalidUrl ? INVALID_URL : VALID_URL,
    suspense: true,
    preferGetMethod: false,
    requestPolicy: 'network-only',
    exchanges: [cacheExchange, fetchExchange],
  });

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setUseInvalidUrl(!useInvalidUrl)}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: useInvalidUrl ? '#dc3545' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          {useInvalidUrl ? 'Use Valid URL' : 'Use Invalid URL (Trigger Error)'}
        </button>
        <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
          Current URL: {useInvalidUrl ? INVALID_URL : VALID_URL}
        </p>
      </div>

      <Provider value={client}>
        <Layout>
          <PokemonList />
        </Layout>
      </Provider>
    </div>
  );
}

export default App;
