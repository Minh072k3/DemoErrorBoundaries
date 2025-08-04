import { useState } from 'react';

export function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error(`${label} đã nổ khi count = 5`);
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: 12, borderRadius: 6 }}>
      <p><strong>{label}</strong>: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Tăng</button>
    </div>
  );
}
