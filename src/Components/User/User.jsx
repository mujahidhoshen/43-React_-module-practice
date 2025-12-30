import React, { Suspense, useState } from 'react';
import "./user.css"
import { Link, useNavigate } from 'react-router';
import UserDetails2 from '../UserDetails2/UserDetails2';

const User = ({user}) => {

const [showInfo,setShowInfo ] = useState(false);

const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`)
.then (res => res.json());
console.log(userPromise);


const navigate = useNavigate();
const handleNavigate = ()=> {
    navigate(`/users/${user.id}`);
}

    return (
        <div className='user-style'>
            <h2>{user.name}</h2>
            <h3>{user.username}</h3>
            <p>Email: {user.email}</p>
            <div className='button'>
            <Link to={`/users/${user.id}`}>
            <button>See Details</button></Link>
            <button onClick={handleNavigate}> Details </button>
            </div>
            <button onClick={ () => setShowInfo(!showInfo)}>
                { showInfo? "Hide" :"Show"} info</button>
                {
                    showInfo && <Suspense fallback = {<span>Loding...</span>}>
                        <UserDetails2 userPromise ={userPromise }></UserDetails2>
                    </Suspense>
                }
        </div>
    );
};

export default User;