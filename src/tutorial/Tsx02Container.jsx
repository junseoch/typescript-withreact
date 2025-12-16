import React from 'react';
import { User } from '../model/User';
import Tsx02 from './Tsx02';

const Tsx02Container = () => {

  const user:User = {
    name: "김세환",
    age: 17,
    address: "경기도 구리시",
    hobby: {
      main: "잠자기",
      sub: "놀고 먹기"
    },
    phone: "01012341234",
    recommender: [
      {name: "홍길동", age: 20, address: "서울시 강남구"},
      {name: "장보고", age: 25, address: "경기도 남양주시"},
      {name: "이순신", age: 33, address: "서울시 중랑구"},
    ]
  }

  return (
    <>
      <Tsx02 user={user} />
    </>
  );
};

export default Tsx02Container;