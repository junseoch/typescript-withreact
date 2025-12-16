import { createContext } from "node:vm";
import { useState } from "react";

export type ContextValues = {
  state: { animals: string[] };
  actions: {
    insert: () => void,
    remove: () => void;
  };
};


const AnimalContext = createContext<ContextValues>({
  state: {animals: []},
  actions: {insert: () => {}, remove: () => {}}
})

  const AnimalsProvider = ({ children }: AnimalsProviderProps) => {
   
}




// 누렁이, 야옹이, 점박이를 지정
// 프로바이더는 App에서 할 것

// insert, remove도 만들어야 함

// AnimalsProvider 제작
// animals 리스트 초기값 ["누렁이", "야옹이", "점박이"]

