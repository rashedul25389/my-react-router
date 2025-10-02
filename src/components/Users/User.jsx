import React, { Suspense, useState } from 'react';
import { Link, Navigate } from 'react-router';
import UserDetails2 from './UserDetails2';

const User = ({ user }) => {
    const { name, email, phone, id } = user;

    // When i show data in same apge same component
    const [showInfo, setShowInfo] = useState(false);
    const usersPromise = fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    ).then((res) => res.json());

    // For Go to home
    const [visitHome, setVisitHome] = useState(false);
    if (visitHome) {
        return <Navigate to={'/'}></Navigate>;
    }

    const userStyle = {
        border: '2px solid red',
        borderRadius: '20px',
        padding: '15px',
        margin: '10px',
    };
    return (
        <div style={userStyle}>
            <h3>{name}</h3>
            <p>{email}</p>
            <p>
                <small>{phone}</small>
            </p>
            <Link to={`/users/${id}`}>
                <button>Show Details</button>
            </Link>
            {/* When i show data in same apge same component */}
            <button onClick={() => setShowInfo(!showInfo)}>
                {showInfo ? 'Hide' : 'Show'} info
            </button>
            {showInfo && (
                <Suspense fallback={<span>Loading....</span>}>
                    <UserDetails2 usersPromise={usersPromise}></UserDetails2>
                </Suspense>
            )}

            {/* For go to home */}
            <button onClick={() => setVisitHome(true)}>Visit Home</button>
        </div>
    );
};

export default User;
