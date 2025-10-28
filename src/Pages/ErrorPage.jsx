import React from 'react';
import Footer from '../Component/Footer';
import Navber from '../Component/Navber';
import Error from '../Component/Error';

const ErrorPage = () => {
    return (
       <>
        <Navber></Navber>
        <Error></Error>
        <Footer></Footer>
       </>
    );
};

export default ErrorPage;