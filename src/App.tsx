import { useState, useEffect } from 'react';
import { searchPersons } from './fuzzySearch';
import './App.css';

function App() {
  const [adminMode, setAdminMode] = useState(false);
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [people, setPeople] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    // @ts-ignore
    window.kioskAPI.getAllPersons().then(setPeople);
  }, [adminMode, message]);

  const filtered = search ? searchPersons(people, search) : people;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setAdminMode(true);
      setMessage('');
    } else {
      setMessage('Wrong password');
    }
  };

  const handleAddPerson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo) return;
    const arrayBuffer = await photo.arrayBuffer();
    // @ts-ignore
    const result = await window.kioskAPI.addPerson(
      name,
      Array.from(new Uint8Array(arrayBuffer)),
      photo.name,
    );
    if (result.success) {
      setMessage(`Person '${name}' added!`);
      setName('');
      setPhoto(null);
    } else {
      setMessage('Failed to add person');
    }
  };

  if (selected) {
    return (
      <div className="person-detail">
        <button onClick={() => setSelected(null)}>Back</button>
        <h2>{selected.name}</h2>
        {selected.photo && (
          <img src={`data/media/${selected.photo}`} alt={selected.name} width={200} />
        )}
        {/* Add more details here as needed */}
      </div>
    );
  }

  if (!adminMode) {
    return (
      <div className="visitor-view">
        <h2>Memorial Kiosk</h2>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="person-grid">
          {filtered.map((person) => (
            <div key={person.id} className="person-card" onClick={() => setSelected(person)}>
              {person.photo && (
                <img src={`data/media/${person.photo}`} alt={person.name} width={100} />
              )}
              <div>{person.name}</div>
            </div>
          ))}
        </div>
        <button onClick={() => setAdminMode(true)}>Admin Login</button>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <h2>Add Person</h2>
      <form onSubmit={handleAddPerson}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files?.[0] || null)}
          required
        />
        <button type="submit">Add</button>
      </form>
      {message && <p>{message}</p>}
      <button onClick={() => setAdminMode(false)}>Exit Admin</button>
    </div>
  );
}

export default App;
