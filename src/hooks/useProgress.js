import { useCallback, useEffect, useState } from 'react';

const KEY = 'webmuammo:progress';

const defaultState = {
  completedLessons: [],
  completedProblems: [],
  testResults: {},
  points: 0
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
}

function write(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

const listeners = new Set();
function notify() {
  listeners.forEach((fn) => fn());
}

export function useProgress() {
  const [state, setState] = useState(read);

  useEffect(() => {
    const update = () => setState(read());
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);

  const completeLesson = useCallback((id) => {
    const cur = read();
    if (cur.completedLessons.includes(id)) return;
    const next = {
      ...cur,
      completedLessons: [...cur.completedLessons, id],
      points: cur.points + 10
    };
    write(next);
    notify();
  }, []);

  const completeProblem = useCallback((id) => {
    const cur = read();
    if (cur.completedProblems.includes(id)) return;
    const next = {
      ...cur,
      completedProblems: [...cur.completedProblems, id],
      points: cur.points + 20
    };
    write(next);
    notify();
  }, []);

  const saveTestResult = useCallback((id, score, total) => {
    const cur = read();
    const prev = cur.testResults[id]?.score ?? 0;
    const gain = Math.max(0, score - prev) * 5;
    const next = {
      ...cur,
      testResults: { ...cur.testResults, [id]: { score, total, at: Date.now() } },
      points: cur.points + gain
    };
    write(next);
    notify();
  }, []);

  const reset = useCallback(() => {
    write(defaultState);
    notify();
  }, []);

  return {
    ...state,
    completeLesson,
    completeProblem,
    saveTestResult,
    reset
  };
}
