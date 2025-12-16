import React, { useState } from 'react';
import Change from './Change';


type User = {
  name: string,
  age: number,
  status: Status[]
}

type Status = string | boolean | number;

// 초기값
const userData:User = {
  name: "초기 유저",
  age: 0,
  status: [""]
}

// 변경값
const chageData:User = {
  name: "홍길동",
  age: 20,
  status: ["여러가지", true, 'value', 30]
}


const ChangeData = () => {  
  const [user, setUser] = useState(userData)
  
    const onChange = () => {
      setUser(chageData)
    }
  
  return (
    <div>
      <Change user={user} onChange={onChange}/>
    </div>
  );
};

export default ChangeData;