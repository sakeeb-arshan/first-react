import { Link, NavLink, useNavigate } from "react-router-dom";
import style from "../Nav/Nav.module.css";
import { useState } from "react";

function Navbar() {

    const [search,setSearch] = useState("")
    const navigate = useNavigate()

    const handleSearch = (e) =>{
        e.preventDefault() 

        navigate("/products", {
            state: {searchText: search}
        })
    }
    return (
        <nav className={`navbar navbar-expand-lg ${style.nav}`} data-bs-theme="dark">
            <div className="container-fluid">
                <a className={`navbar-brand ${style.brand}`} href="#">Navbar</a>

                <button
                    className={`navbar-toggler ${style.toggler}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <NavLink className="nav-link" aria-current="page" to="/">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/products">products</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/banner">banner</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/login">Login</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/counter">Counter</NavLink>
                        </li>
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link"
                                href="/menu"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="true"
                            >
                                Menu
                            </a>
                            <ul className={`dropdown-menu ${style.dropdown}`}>
                                <li><NavLink className={`dropdown-item ${style.dropdownItem}`} to="/todo">Todo</NavLink></li>
                                <li><NavLink className={`dropdown-item ${style.dropdownItem}`} to="/reduxproducts">Rproducts</NavLink></li>
                                <li><hr className={`dropdown-divider ${style.divider}`} /></li>
                                <li><a className={`dropdown-item ${style.dropdownItem}`} href="#">Something else here</a></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link disabled ${style.disabled}`} aria-disabled="true">Disabled</a>
                        </li>
                    </ul>

                    <form onSubmit={handleSearch} className="d-flex" role="search">
                        <input
                            className={`form-control me-2 ${style.searchInput}`}
                            type="search"
                            placeholder="Search"
                            aria-label="Search"
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button className={`btn ${style.searchBtn}`} type="submit">Search</button>
                    </form>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;