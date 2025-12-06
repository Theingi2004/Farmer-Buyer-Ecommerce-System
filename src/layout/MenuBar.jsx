import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "../assets/css/MenuBar.css";

function MenuBar() {
  const [categories, setCategories] = useState([]);
  const fetchCategories = async () => {
    try {
      const response = await API.get("/categories");
      console.log(response.data)
      setCategories(Array.isArray(response.data) ? response.data : [response.data]);
      console.log(categories.data)
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]); 
    }
  };


  useEffect(() => {
    
    fetchCategories();
    console.log(categories)
  }, []);

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid justify-content-center">
        <ul className="navbar-nav align-items-center">
          <li className="nav-item">
            <Link className="nav-link active-pill" to="/home">HOME</Link>
          </li>

          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle"
              href="#"
              id="categoriesDropdown"
              role="button"
              data-bs-toggle="dropdown"
            >
              CATEGORIES
            </a>
            <ul className="dropdown-menu" aria-labelledby="categoriesDropdown">
              {categories.map((cat) => (
                
                <li key={cat.categoryId}>
                    {console.log(cat.name)}
                  <Link
                    className="dropdown-item"
                    to={`/category/${cat.categoryId}`} 
                  >
                    {cat.name}

                  </Link>
                </li>
              ))}
            </ul>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/about">ABOUT</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/contacts">CONTACTS</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/help">HELP</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default MenuBar;
