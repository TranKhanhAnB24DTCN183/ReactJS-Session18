import { useReducer } from 'react';

type State = {
  text: string;
};

type Action = {
  type: string;
  payload: string;
};

function reducer(state: State, action: Action) {
  switch (action.type) {
    case 'TEXT':
      return { ...state, text: action.payload };
    default:
      return state;
  }
}

const initialState = { text: 'Nam' };

export default function PTIT_CNTT03_IT104_Session18_Bai06() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'TEXT', payload: e.target.value });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: '100vh',
        alignItems: 'center'
      }}
    >
      <div
        style={{
          fontSize: '24px',
          color: '#333',
          backgroundColor: '#f0f0f0',
          padding: '10px 20px',
          borderRadius: '5px',
          boxShadow: '1px 3px 4px rgba(92, 255, 51, 0.97)'
        }}
      >
        <h3>Bạn chọn: {state.text}</h3>

        <input type="radio" id="Nam" name="gender" value="Nam" checked={state.text === 'Nam'} onChange={handleChange} />
        <label htmlFor="Nam">Nam</label>
        <br />

        <input type="radio" id="Nu" name="gender" value="Nữ" checked={state.text === 'Nữ'} onChange={handleChange} />
        <label htmlFor="Nu">Nữ</label>
        <br />

        <input type="radio" id="Khac" name="gender" value="Khác" checked={state.text === 'Khác'} onChange={handleChange} />
        <label htmlFor="Khac">Khác</label>
        <br />
      </div>
    </div>
  );
}
