import { useEffect, useState } from 'react';

interface Props {
  label: string;
}

interface User {
  name: { first: string; last: string };
  email: string;
}

export function UserCard({ label }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch('https://api.randomuser.fake/error') // cố tình lỗi
      .then(res => {
        if (!res.ok) throw new Error('API trả về lỗi');
        return res.json();
      })
      .then(data => {
        const user = data.results?.[0];
        if (!user?.name?.first) throw new Error('Không có dữ liệu hợp lệ');
        setUser(user);
      })
      .catch(err => {
        console.error(`${label} gặp lỗi:`, err);
        setError(err);
      });
  }, [label]);

  if (error) throw error;
  if (!user) return <p>{label}: Đang tải...</p>;

  return (
    <div style={{ padding: 12, border: '1px dashed #aaa' }}>
      <p><strong>{label}</strong></p>
      <p>👤 {user.name.first} {user.name.last}</p>
      <p>📧 {user.email}</p>
    </div>
  );
}
