import React from 'react';

type CountProps = {
  number: number,
  increase: () => void,
  decrease: () => void
}

const Count = ({number, increase, decrease}:CountProps) => {
  return (
    <div>
      <button onClick={decrease}>-1</button>
      {number}
      <button onClick={increase}>+1</button>
    </div>
  );
};

export default Count;