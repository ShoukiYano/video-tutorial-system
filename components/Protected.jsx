
import { useEffect, useState } from 'react';

export default function Protected({ children }) {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => { if (r.ok) return r.json(); throw new Error('unauth'); })
      .then(() => setOk(true))
      .catch(() => { window.location.href = '/login'; });
  }, []);

  if (!ok) return null;
  return children;
}
