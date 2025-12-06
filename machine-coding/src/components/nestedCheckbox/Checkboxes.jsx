import "./Checbox.css";
import React from "react";

const Checkboxes = ({ data, checked, setChecked }) => {
  const handleChange = (e, node) => {
    setChecked((prev) => {
      const newState = { ...prev, [node.id]: e.target.checked };

      const updateChild = (node) => {
        console.log(e);
        if (node.children) {
          node.children?.forEach((node) => {
            return (newState[node.id] = e.target.checked);
          });
        }
      };

      updateChild(node);

      return newState;
    });
  };
  console.log(checked);
  return (
    <div>
      {data.map((node) => {
        return (
          <div>
            <input
              type="checkbox"
              id={node.title}
              onChange={(e) => handleChange(e, node)}
            />
            <label>{node.title}</label>
            <div className="childCheckbox">
              {node.children && <Checkboxes data={node.children} />}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Checkboxes;
