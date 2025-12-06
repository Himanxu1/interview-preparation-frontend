import React from "react";
import Checkboxes from "./Checkboxes";

const data = [
  {
    id: 1,
    title: "Parent 1",
    children: [
      {
        id: 2,
        title: "child1",
        children: [
          {
            id: 3,
            title: "child2",
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Parent 2",
    children: [
      {
        id: 5,
        title: "child3",
      },
    ],
  },
  {
    id: 6,
    title: "Parent 2",
    children: [
      {
        id: 7,
        title: "child4",
      },
    ],
  },
  {
    id: 8,
    title: "Parent 3",
    children: [
      {
        id: 9,
        title: "child5",
      },
    ],
  },
];

const NestedCheckbox = ({ checked, setChecked }) => {
  return (
    <div>
      <Checkboxes data={data} checked={checked} setChecked={setChecked} />
    </div>
  );
};

export default NestedCheckbox;
