import { useReducer } from 'react';

type State = {
  count: number;
};

type Action = { type: string };

const initialState = { count: 0 };

function reducer(state: State, action: Action) {
  switch (action.type) {
    case 'INCREASE':
      return { count: state.count + 1 };
    default:
      return state;
  }
}

export default function PTIT_CNTT03_IT104_Session18_Bai01() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleClick = () => {
    dispatch({ type: 'INCREASE' });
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
        <h2>Count: {state.count}</h2>
        <button
          style={{
            fontSize: '24px',
            color: '#333',
            backgroundColor: '#f0f0f0',
            textAlign: 'center',
            padding: '5px 10px',
            borderRadius: '5px',
            boxShadow: '1px 3px 4px rgba(92, 255, 51, 0.97)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            border: 'none'
          }}
          onClick={handleClick}
        >
          Increase
        </button>
      </div>
    </div>
  );
}
