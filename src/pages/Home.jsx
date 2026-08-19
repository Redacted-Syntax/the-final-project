import { useState, useEffect } from "react";
import data from "../data.js";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import "../index.css";
import sunIcon from "../assets/images/icon-sun.svg";
import moonIcon from "../assets/images/icon-moon.svg";

function Home() {
  const [extensions, setExtensions] = useState(data);
  const [filter, setFilter] = useState("all");
  

  // form fields (bonus)
  const [newName, setNewName] = useState("");
  const [darkMode, setDarkMode] = useState(false); 
  const [newDescription, setNewDescription] = useState("");

  
 
  
 
  // flip isActive on the ONE card whose id matches
  function toggleActive(id) {
    setExtensions(
      extensions.map((ext) =>
        ext.id === id ? { ...ext, isActive: !ext.isActive } : ext
      )
    );
  }

  // keep every card EXCEPT the one we removed
  function removeExtension(id) {
    setExtensions(extensions.filter((ext) => ext.id !== id));
  }

  function handleFilterChange(newFilter) {
    setFilter(newFilter);
  }

  function handleAddExtension(event) {
    event.preventDefault();
    if (newName.trim() === "") return; 

    const newExtension = {
      id: Date.now(),              
      logo: "/logos/logo-devlens.svg",   
      name: newName,
      description: newDescription,
      isActive: true,
    };

    setExtensions([...extensions, newExtension]);
    setNewName("");
    setNewDescription("");
  }

  
  const visibleExtensions = extensions.filter((ext) => {
    if (filter === "active") return ext.isActive;
    if (filter === "inactive") return !ext.isActive;
    return true; 
  });

  return (
        <div className={`app ${darkMode ? "dark" : "light"}`}>
      <header className="header">
        <h1> Extensions </h1>
        <Button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? (
            <>
              <img src={sunIcon} alt=" simple drawimg of the sun." /> 
            </>
          ) : (
              <>
              <img src={moonIcon} alt=" simple drawimg of the moon." />

            </>
          )}
        </Button>
      
      </header>

      <div className="list-head">
  <h2>Extensions List</h2>
  <div className="filter-bar">
    <Button className={filter === "all" ? "filter-btn active" : "filter-btn"} onClick={() => handleFilterChange("all")}>All</Button>
    <Button className={filter === "active" ? "filter-btn active" : "filter-btn"} onClick={() => handleFilterChange("active")}>Active</Button>
    <Button className={filter === "inactive" ? "filter-btn active" : "filter-btn"} onClick={() => handleFilterChange("inactive")}>Inactive</Button>
  </div>
</div>

      <form className="add-form" onSubmit={handleAddExtension}>
        <input
          type="text"
          placeholder="Extension name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Short description"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
        <Button type="submit"> Add extension </Button>
      </form>

      <main className="card-list">
        {visibleExtensions.map((ext) => (
          <Card
            key={ext.id}
            ext={ext}
            darkMode={darkMode}
            onToggle={toggleActive}
            onRemove={removeExtension}
          />
        ))}
      </main>
    </div>
  );
}

export default Home;