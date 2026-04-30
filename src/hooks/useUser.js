import { useCallback, useEffect, useState } from 'react';

const KEY = 'webmuammo:user';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(user) {
  try {
    if (user) localStorage.setItem(KEY, JSON.stringify(user));
    else localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn());

export function useUser() {
  const [user, setUser] = useState(read);

  useEffect(() => {
    const update = () => setUser(read());
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);

  const login = useCallback((data) => {
    const u = {
      name: data.name.trim(),
      group: (data.group || '').trim(),
      at: Date.now()
    };
    write(u);
    notify();
    return u;
  }, []);

  const logout = useCallback(() => {
    write(null);
    notify();
  }, []);

  return { user, login, logout };
}
