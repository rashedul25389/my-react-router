import React from 'react';
import { Link, useNavigate } from 'react-router';

const SinglePost = ({ post }) => {
    const { id, title } = post;

    // For on clcik
    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate(`/posts/${id}`);
    };

    return (
        <div
            style={{
                border: '1px solid yellow',
                borderRadius: '15px',
                width: '400px',
                padding: '10px',
                marginBottom: '10px',
            }}>
            <h3>{title}</h3>
            <Link to={`/posts/${id}`}>
                <button>Show Details</button>
            </Link>
            {/* For on clcik */}
            <button onClick={() => handleNavigate()}>Details button</button>
        </div>
    );
};

export default SinglePost;
