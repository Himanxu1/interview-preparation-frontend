import React, { useState } from "react";
import Profile from "./Profile";
import Interest from "./Interest";
import Setting from "./Setting";

const TabComponent = () => {
  const [formData, setFormData] = useState({
    name: "Himanshu",
    age: 13,
    email: "singh",
    interests: ["coding", "gaming"],
    theme: "dark",
  });
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    {
      name: "Profile",
      component: Profile,
    },
    {
      name: "Interest",
      component: Interest,
    },
    {
      name: "Setting",
      component: Setting,
    },
  ];
  const ActiveTabComponent = tabs[activeTab].component;
  return (
    <div>
      {/* Containter */}

      <div className="tabForm">
        {tabs.map((t, index) => {
          return (
            <div className="tabFormBtns">
              <p onClick={() => setActiveTab(index)}>{t.name}</p>
            </div>
          );
        })}
      </div>
      <div className="component">
        <ActiveTabComponent data={formData} setData={setFormData} />
      </div>
    </div>
  );
};

export default TabComponent;
