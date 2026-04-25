import React from 'react';

const FooterComponent = () => {
    return (
        <footer className="bg-dark text-white text-center py-3 mt-5">
            <p className="mb-0">
                &copy; {new Date().getFullYear()} Employee Management System. All rights reserved.
            </p>
        </footer>
    );
};

export default FooterComponent;
