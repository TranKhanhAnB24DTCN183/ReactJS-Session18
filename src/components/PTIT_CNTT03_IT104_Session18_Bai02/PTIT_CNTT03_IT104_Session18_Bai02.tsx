import { useMemo } from 'react';

type User = {
  id: number;
  name: string;
  age: number;
};

export default function PTIT_CNTT03_IT104_Session18_Bai01() {
  const users: User[] = [
    { id: 1, name: 'An', age: 17 },
    { id: 2, name: 'Bình', age: 20 },
    { id: 3, name: 'Cường', age: 25 },
    { id: 4, name: 'Dung', age: 16 }
  ];

  const filteredUsers = useMemo(() => {
    console.log('Đang lọc danh sách...');
    return users.filter(user => user.age > 18);
  }, [users]);

  return (
    <div>
      <h2>Danh sách người dùng trên 18 tuổi</h2>
      <ul>
        {filteredUsers.map(user => (
          <li key={user.id}>
            {user.name} - {user.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  );
}
