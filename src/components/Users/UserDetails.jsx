import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    const { name, email, phone, website } = user;

    // For go back
    const navigate = useNavigate();

    const userId = useParams();
    console.log(userId);

    // const paramns = useParams();
    // console.log(paramns);
    return (
        <div>
            <h3>User details here</h3>
            <div
                style={{
                    border: '2px solid green',
                    padding: '10px',
                    borderRadius: '15px',
                }}>
                <h2>Name: {name}</h2>
                <h4>User Email: {email}</h4>
                <h6>User Number: {phone}</h6>
                <h6>User website: {website}</h6>
                {/* for go back */}
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        </div>
    );
};

export default UserDetails;
