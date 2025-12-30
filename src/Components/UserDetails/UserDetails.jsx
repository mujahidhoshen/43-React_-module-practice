import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const UserDetails = () => {


    const userData = useLoaderData()

    const navigate = useNavigate();

    return (
        <div className='user-style'>
            <h2>{userData.name}</h2>
            <h3>{userData.username}</h3>
            <p>Email: {userData.email}</p>
            <p>Address: {userData.address.street}</p>
            <p>City: {userData.address.city}</p>
            <p>Pone: {userData.phone}</p>
            <button onClick={ () =>  navigate(-1) }>Go Back</button>
        </div>
    );
};

export default UserDetails;