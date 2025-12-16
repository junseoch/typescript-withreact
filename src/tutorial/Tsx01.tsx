import React from 'react';

const Tsx01:React.FC = () => {

  const name:string = "홍길동";
  const age:number = 20;
  const isTrue:boolean = false;
  const arr:[] = []
  const numberArr:number[] = [10, 20, 30]
  const strArr:string[] = ["a", "b", "c"]

  return (
    <div>
      {name}
    </div>
  );
};

export default Tsx01;