import React from 'react';
import Tsx03 from './Tsx03';

// 함수 넘기기
const Tsx03Container:React.FC = () => {

  const name:string = "김세환"
  const printConsoleName = ():void => {
    console.log(name)
  }

  return (
    <div>
      <Tsx03 printConsoleName={printConsoleName}/>
    </div>
  );
};

export default Tsx03Container;