import { memo, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { Container, PostForm } from '../components';
import service from '../appwrite/config';
const EditPost = () => {
    const navigate = useNavigate();
    const slug = useParams();
    const [post,setPost] = useState(null);
    useEffect(()=>{
        if(slug){
            service.getPost(slug).then((data)=>{
                if(data){
                    setPost(data);
                }
            })
        }
        else{
            navigate('/')
        }
    },[])
  return post?<div className='py-8'>
    <Container >
        <PostForm post={post} />
    </Container>
  </div>:null;
};

export default memo(EditPost);