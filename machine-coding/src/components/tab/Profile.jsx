import React from "react";

const Profile = ({ data, setData }) => {
  const handleDataChange = (e, name) => {
    setData((prev) => {
      return { ...prev, [name]: e.target.value };
    });
  };
  return (
    <div>
      <div>
        <label>Name : </label>
        <input
          type="text"
          placeholder={data.name}
          onChange={(e) => handleDataChange(e, "name")}
        />
      </div>
      <div>
        <label>Age :</label>
        <input
          type="number"
          placeholder={data.age}
          onChange={(e) => handleDataChange(e, "age")}
        />
      </div>
      <div>
        <label>Email :</label>
        <input
          type="text"
          placeholder={data.email}
          onChange={(e) => handleDataChange(e, "email")}
        />
      </div>
    </div>
  );
};

export default Profile;
