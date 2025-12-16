import React, { useState } from 'react';
import Count from './Count';

const CountContainer = () => {

  const [number, setNumber] = useState<number>(0) // 사용할 때 값을 지정해줘야 함
  const increase = ():void => {
    setNumber(number + 1)
  }

  const decrease = ():void => {
    setNumber(number - 1)
  }

  return (
    // <Count number={number}/>
    <>
    </>
  );
};

export default CountContainer;