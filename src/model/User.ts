type Hobby = {
  main: string;
  sub: string
}

type Recommender = {
  name: string;
  age: number;
  address: string;
}

export type User = {
  name: string; 
  age: number;
  address: string;
  hobby: Hobby,
  phone: string,
  recommender: Recommender[]
}

// export type User = {
//   name: string,
//   age: number,
//   address: string,
//   hobby: {
//     main: string,
//     sub: string
//   },
//   phone: string,
//   recommendar:Recommender[]
// }