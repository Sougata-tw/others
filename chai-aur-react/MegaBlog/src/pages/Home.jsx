import { memo, useState, useEffect } from 'react';
import service from '../appwrite/config';
import { Container, PostCard } from '../components';
const Home = () => {
    const [posts, setPosts] = useState([]);
    useEffect(()=>{
        service.getAllPosts([]).then((data)=>{
            if(data){
                setPosts(posts.documents)
            }
        })
    },[])
  return posts.length >0 ?(
    <div className='py-8 w-full'>
      <h2>Home</h2>
      <Container>
        <div className='flex flex-wrap'>
            {posts?.map((post)=>(
                <div key={post?.$id} className='p-2 w-1/4'>
                    <PostCard post={post}/>
                </div>
            ))}
        </div>
      </Container>
    </div>
  ):(
    <div className='w-full py-8 mt-8 text-center'>
        <Container>
            <div className='flex flex-wrap'>
                <div className='p-2 w-full'>
                    <h1 className='text-2xl font-bold hover:text:gray-500'>Please login to read posts</h1>

                </div>
            </div>
        </Container>
    </div>
  );
};

export default memo(Home);