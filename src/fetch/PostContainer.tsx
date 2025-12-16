import React, { useEffect, useState } from 'react';
import type { Post as PostType } from '../model/Post';
import Post from './Post';

// https://jsonplaceholder.typicode.com/posts
// title 타이틀만 li태그로 출력하기 
const PostContainer = () => {
  const [posts, setPosts] = useState<PostType[]>([]);
   
  useEffect(() => {
    const getPosts = async ():Promise<PostType[]> => {
      const response:Response = await fetch("https://jsonplaceholder.typicode.com/posts")
      const posts:PostType[] = await response.json()
      return posts 
    }

    getPosts()
      .then(setPosts)
  }, [])

  const postList = posts.map((post:PostType) => post.title).map((title:string, i:number) => <Post key={i} title={title} />)

  return (
    <ul>
      {postList}
    </ul>
  );
};

export default PostContainer;