import React from "react";

const Input = (props) => {
  return (
    <>
      <input
        className="form-control mt-3"
        type="text"
        name="addTask"
        id="addTask"
        placeholder="Enter ynew task"
        style={{width:"50%"}}
        onChange={props.getTask}
      />
    </>
  );
};

export default Input;
