import React from 'react';
import Component2 from './Component2';

function Component1({ name }) {
    return (
        <h1>
            Hello <Component2 name={name} />
        </h1>
    );
}

export default Component1;
