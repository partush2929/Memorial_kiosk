// Minimal fuse.js usage: fuzzy search for persons by name
import Fuse from 'fuse.js';

export function searchPersons(persons, query) {
  const fuse = new Fuse(persons, { keys: ['name'], threshold: 0.3 });
  return fuse.search(query).map((result) => result.item);
}
