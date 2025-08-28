import React, { useState, useCallback } from 'react';

export default function PTIT_CNTT03_IT104_Session18_Bai04() {
  const [color, setColor] = useState<string>('');

  const handleChangeColor = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setColor(event.target.value);
  }, []);

  return (
    <div>
      <div
        style={{
          padding: '20px',
          fontFamily: 'Arial, sans-serif',
          textAlign: 'center'
        }}
      >
        <input type="color" value={color} onChange={handleChangeColor} style={{ width: '80px', height: '40px', cursor: 'pointer' }} />
        <p style={{ marginTop: '20px' }}>
          Màu đã chọn: <b>{color}</b>
        </p>
        <div
          style={{
            marginTop: '10px',
            width: '100px',
            height: '100px',
            backgroundColor: color,
            border: '2px solid #ccc',
            borderRadius: '8px',
            display: 'inline-block'
          }}
        ></div>
      </div>
    </div>
  );
}
