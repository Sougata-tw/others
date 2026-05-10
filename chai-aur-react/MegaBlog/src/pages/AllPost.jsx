import { memo, useState, useEffect } from 'react';
import { Container, PostCard } from '../components';
import service from '../appwrite/config';
const AllPost = () => {
    const [posts,setPosts] = useState();
    useEffect(()=>{
        service.getAllPosts([]).then((data)=>{
            if(data){
                setPosts(data);
            }
        })
    },[])
  return (
    <div className='py-8'>
        <Container>
            <div className='flex flex-wrap'>
            {posts?.map((post)=>(
                <div className='p-2 w-1/4' key={post.$id}>
                    <PostCard  post={post} />
                </div>
            ))}
            </div>
        </Container>
    </div>
  );
};

export default memo(AllPost);