import React, { useState, useEffect } from "react";
import axios from "axios";
import './Home.css';

function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    axios.get('https://pokeapi.co/api/v2/pokemon?limit=20')
      .then(res => {
        const results = res.data && res.data.results ? res.data.results : [];

        const enriched = results.map(r => {
          const match = r.url.match(/\/pokemon\/(\d+)\//);
          const id = match ? match[1] : r.name;
          const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
          return { name: r.name, url: r.url, id, image };
        });

        if (mounted) {
          setData(enriched);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Failed to fetch Pokémon:', err);
        if (mounted) {
          setData([]);
          setLoading(false);
        }
      });

    return () => { mounted = false; };
  }, []);

  return (
    <div className="home">
      <h1>Home</h1>
      <div className="data">
        {loading ? (
          <p>Loading...</p>
        ) : data.length > 0 ? (
          data.map(item => (
            <div key={item.id} className="card">
              <img src={item.image} alt={item.name} />
              <h2>{item.name}</h2>
              <p>{item.url}</p>
            </div>
          ))
        ) : (
          <p>No Pokémon found.</p>
        )}
      </div>
    </div>
  );
}

export default Home;