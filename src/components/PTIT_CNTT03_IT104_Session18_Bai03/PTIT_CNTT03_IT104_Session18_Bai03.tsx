import { useCallback } from 'react';
type FormData = {
  email: string;
  password: string;
};

export default function PTIT_CNTT03_IT104_Session18_Bai03() {
  const handleSubmit = useCallback((event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data: FormData = {
      email: formData.get('email') as string,
      password: formData.get('password') as string
    };
    console.log(data);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f9f9f9'
      }}
    >
      <form
        action=""
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#fff',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          width: '280px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontFamily: 'Arial, sans-serif'
        }}
      >
        <p
          style={{
            textAlign: 'center',
            fontWeight: 'bold',
            margin: '0 0 10px'
          }}
        >
          LoginForm
        </p>
        <label>Email:</label>
        <input
          name="email"
          type="email"
          placeholder="Email"
          style={{
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        <label>Password:</label>
        <input
          name="password"
          type="password"
          placeholder="Password"
          style={{
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        <button
          style={{
            backgroundColor: 'blue',
            color: 'white',
            padding: '10px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            marginTop: '10px'
          }}
        >
          Đăng ký
        </button>
      </form>
    </div>
  );
}
