import React, { use } from 'react';

const Users2 = ({ usersPromise }) => {
    const users2 = use(usersPromise);
    // console.log('users 2 data', users2);
    return (
        <div>
            <h3>This is Users2: {users2.length}</h3>
        </div>
    );
};

export default Users2;
