import React from 'react';

type Tsx03Props = {
  printConsoleName: () => void
}

const Tsx03:React.FC<Tsx03Props> = ({printConsoleName}) => {
  return (
    <div>
      <button onClick={printConsoleName}>버튼</button>
    </div>
  );
};

export default Tsx03;