const API_URL = 'http://127.0.0.1:5000/api/engine';

export async function getData() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addData(data) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateData(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteData(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  return res.json();
}