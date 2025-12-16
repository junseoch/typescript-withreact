import React, { useContext, useState } from 'react';

// context에 저장된 동물 세마리를 버튼으로 출력
// input에 동물 입력하고 엔터를 누르면 동물 버튼이 추가
// 동물 버튼을 클릭하면 해당 버튼을 삭제

const Animals = () => {

  const [text, setText] = useState<string>("");

  return (
    <div>
      <input type='text'/>
    </div>
  );
};

export default Animals;