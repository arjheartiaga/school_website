import { useState, useEffect } from 'react';

function AdminDashboard() {
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    fetch('http://localhost/react_backend/backend/track_visit.php')
      .then(res => res.json())
      .then(data => setVisits(data.totalVisits))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Total Website Visits: <strong>{visits}</strong></p>
    </div>
  );
}

export default AdminDashboard;
