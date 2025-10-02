import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {
    const post = useLoaderData();
    const navigate = useNavigate();
    return (
        <div
            style={{
                border: '1px solid green',
                borderRadius: '15px',
                width: '500px',
                padding: '5px',
                marginTop: '50px',
            }}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default PostDetails;
