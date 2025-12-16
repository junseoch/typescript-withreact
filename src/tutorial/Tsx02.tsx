import React from 'react';
import { User } from '../model/User';

type UserProps = {
  user:User
}

// props로 받아서
// name 화면에 출력하기
const Tsx02:React.FC<UserProps> = ({user}) => {
  return (
    <div>
      {user.name}
    </div>
  );
};

export default Tsx02;