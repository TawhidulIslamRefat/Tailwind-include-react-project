import React from 'react';

const Link = ({navIteam}) => {
    return (
       <li>
        <a href="{navIteam.path}">{navIteam.name}</a>
       </li>
    );
};

export default Link;