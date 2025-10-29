import React, {useState} from 'react';
import axios from 'axios';

export default function Search(){
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  async function doSearch(e){
    e.preventDefault();
    if(!q) return;
    setLoading(true);
    try{
      const resp = await axios.post('http://localhost:5000/api/search', { query: q });
      setResults(resp.data);
    }catch(err){
      console.error(err);
      alert('Error contacting backend. Make sure backend is running.');
    }finally{
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={doSearch} style={{marginBottom:10}}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Enter topic" style={{width:400, padding:8}} />
        <button type="submit" style={{marginLeft:8, padding:'8px 12px'}}>Search</button>
      </form>

      {loading && <div>Loading...</div>}

      {results && (
        <div>
          <h3>Search Results</h3>
          <ul>
            {results.summaries.map((s,idx)=>(
              <li key={idx} style={{marginBottom:12, border:'1px solid #ddd', padding:8}}>
                <strong>{s.title}</strong>
                <div>{s.summary}</div>
                <div><em>Takeaways: {s.takeaways.join(', ')}</em></div>
                <a href={s.url} target="_blank" rel="noreferrer">Source</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
