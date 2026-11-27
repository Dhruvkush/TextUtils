import lightlogo from "../assets/lightlogo.png";
import darklogo from "../assets/darklogo.png";
import { Link } from "react-router-dom";
// import PropTypes from 'prop-types'
  
export default function Navbar(props) {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}
    >
      <div className="container-fluid">
      
        <div className="navbar-collapse d-flex " id="navbarTogglerDemo01">
          <a className="navbar-brand" href="/"
          style={{fontFamily:"cal sans"}}>
            {props.title}
          </a>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" aria-disabled="true" to="/About">
                About
              </Link>

            </li>
          </ul>
          {/* <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form> */}
     

          <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
            <img
                onClick={props.toggleMode}
                src={props.mode === "dark" ? lightlogo : darklogo}      // icons
                alt="Toggle dark mode"
                width="20"
                height="20"
                style={{
                  cursor: "pointer",
                  filter: props.mode === "dark" ? "invert(1)" : "none",
                  marginRight: "20px"
                }}
              />
        
          </div>
        </div>
      </div>
    </nav>
  );
}

// Navbar.propTypes = {
//     title: PropTypes.string.isRequired,
//     Abouttext: PropTypes.string.isRequired
// }

// Navbar.defaultProps = {
//     title: 'set title here',
//     Abouttext: 'about text here'
// };
