import { useReducer, useEffect, useState } from 'react';

type Job = {
  id: number;
  title: string;
};

type Action = { type: 'ADD'; payload: string } | { type: 'REMOVE'; payload: string | number } | { type: 'SET'; payload: Job[] };

function jobReducer(state: Job[], action: Action): Job[] {
  console.log(action);

  switch (action.type) {
    case 'SET':
      return action.payload;
    case 'ADD':
      const newJob: Job = {
        id: Date.now(),
        title: action.payload
      };
      const added = [...state, newJob];
      localStorage.setItem('jobs', JSON.stringify(added));
      return added;
    case 'REMOVE':
      const filtered = state.filter(job => job.id !== action.payload);
      localStorage.setItem('jobs', JSON.stringify(filtered));
      return filtered;
    default:
      return state;
  }
}

export default function PTIT_CNTT03_IT104_Session18_Bai08() {
  const [input, setInput] = useState('');
  const [jobs, dispatch] = useReducer(jobReducer, []);

  useEffect(() => {
    const savedJobs = localStorage.getItem('jobs');
    if (savedJobs) {
      dispatch({ type: 'SET', payload: JSON.parse(savedJobs) });
    }
  }, []);

  const handleAdd = () => {
    if (input.trim() === '') return;
    dispatch({ type: 'ADD', payload: input });
    setInput('');
  };

  const handleRemove = (id: number) => {
    const isConfirmed = window.confirm('Bạn có chắc chắn muốn xóa công việc này?');
    if (isConfirmed) {
      dispatch({ type: 'REMOVE', payload: id });
    }
  };

  return (
    <div
      style={{
        width: '400px',
        margin: '40px auto',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <input
          type="text"
          placeholder="Nhập tên công việc"
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{
            flex: 1,
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            backgroundColor: 'green',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Thêm
        </button>
      </div>

      <div
        style={{
          border: '1px solid #ddd',
          borderRadius: '4px',
          overflow: 'hidden'
        }}
      >
        {jobs.map(job => (
          <div
            key={job.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              borderBottom: '1px solid #eee'
            }}
          >
            <span>{job.title}</span>
            <button
              onClick={() => handleRemove(job.id)}
              style={{
                backgroundColor: 'red',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
