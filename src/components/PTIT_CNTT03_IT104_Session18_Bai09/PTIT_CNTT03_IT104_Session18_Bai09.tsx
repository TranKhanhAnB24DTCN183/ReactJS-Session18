import { useReducer, useState } from 'react';

type State = {
  email: string;
  password: string;
  rememberMe: boolean;
};

type Action = { type: 'EMAIL'; payload: string } | { type: 'PASSWORD'; payload: string } | { type: 'TOGGLE' } | { type: 'RESET' };

const initialState: State = {
  email: '',
  password: '',
  rememberMe: false
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'EMAIL':
      return { ...state, email: action.payload };
    case 'PASSWORD':
      return { ...state, password: action.payload };
    case 'TOGGLE':
      return { ...state, rememberMe: !state.rememberMe };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export default function PTIT_CNTT03_IT104_Session18_Bai0() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValid = validateEmail(state.email) && state.password.length >= 6;

  const handleLogin = () => {
    if (!isValid) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert('Đăng nhập thành công!');
      dispatch({ type: 'RESET' });
    }, 1200);
  };

  return (
    <div
      style={{
        width: '350px',
        margin: '50px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        fontFamily: 'Arial'
      }}
    >
      <h2 style={{ textAlign: 'center' }}>Login</h2>

      <div style={{ marginBottom: '12px' }}>
        <label>Email</label>
        <input type="text" value={state.email} onChange={e => dispatch({ type: 'EMAIL', payload: e.target.value })} style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        {!validateEmail(state.email) && state.email !== '' && <small style={{ color: 'red' }}>Email không hợp lệ</small>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label>Password</label>
        <input type="password" value={state.password} onChange={e => dispatch({ type: 'PASSWORD', payload: e.target.value })} style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        {state.password !== '' && state.password.length < 6 && <small style={{ color: 'red' }}>Mật khẩu phải ≥ 6 ký tự</small>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label>
          <input type="checkbox" checked={state.rememberMe} onChange={() => dispatch({ type: 'TOGGLE' })} />
          Remember me
        </label>
      </div>

      <button
        onClick={handleLogin}
        disabled={!isValid || loading}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: isValid ? 'green' : 'gray',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: isValid ? 'pointer' : 'not-allowed'
        }}
      >
        {loading ? 'Loading...' : 'Login'}
      </button>

      <div style={{ marginTop: '10px', textAlign: 'center' }}>
        <a href="#">Forgot password?</a>
      </div>
    </div>
  );
}
