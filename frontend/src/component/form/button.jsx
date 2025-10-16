import React from 'react';

const Button = (props) => {
    return (
        <>
           <button type="button" class="btn btn-dark m-3 " onClick={props.handletask}>{props.label}</button> 
        </>
    );
}

export default Button;
