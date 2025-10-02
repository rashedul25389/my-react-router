import React, { use } from 'react';

const UserDetails2 = ({ usersPromise }) => {
    const user = use(usersPromise);
    const { name, username } = user;
    return (
        <div
            style={{
                border: '1px solid purple',
                borderRadius: '10px',
                padding: '5px',
                marginTop: '10px',
            }}>
            <h2>Name: {name}</h2>
            <h4>User Name: {username}</h4>
        </div>
    );
};

export default UserDetails2;
