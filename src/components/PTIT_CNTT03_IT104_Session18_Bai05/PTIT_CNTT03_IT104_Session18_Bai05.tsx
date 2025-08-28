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
      return { ...state, text: action.payload};
    default:
      return state;
  }
}
const initialState = { text: '' };
export default function PTIT_CNTT03_IT104_Session18_Bai05() {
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
        <h3>{state.text}</h3>
        <input type="text" placeholder="Nhập vào đây..." value={state.text} onChange={handleChange} />
      </div>
    </div>
  );
}
