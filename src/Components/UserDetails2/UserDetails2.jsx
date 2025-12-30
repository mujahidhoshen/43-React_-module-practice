import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {

    const user = use(userPromise)
    // console.log('user detailes2', user);
    

    return (
        <div>
            <span>{user.name}</span>
        </div>
    );
};

export default UserDetails2;