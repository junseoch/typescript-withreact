import React from 'react';
import ChangeData from './ChangeData';

type User = {
  name: string,
  age: number,
  status: Status[]
}

type Status = string | boolean | number;

type ChangeProps = {
  
  user: User;
  onChange: () => void;

}

// const [user, setUser] = useState<User>(userData);


const Change = ({user, onChange}:ChangeProps) => {

  return (
    <div>
      {/* 버튼을 누르면 기존 userData를 changeData로 변경하여 화면에 출력하시오 */}
      <button onClick={onChange}>유저 체인지 버튼</button>
      <div>{user.name}</div>
      <div>{user.age}</div>

    </div>
  );
};

export default Change;