import {useContext} from 'react'
// import { jwtDecode } from "jwt-decode"
import AuthContext from '../context/AuthContext'
import { Link } from 'react-router-dom'

function Navbar() {

  const {logoutUser} = useContext(AuthContext)
  const token = localStorage.getItem("authTokens")

  if (token){
    // const decoded = jwtDecode(token)
    // var user_id = decoded.user_id
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top bg-dark">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          <img style={{width:"120px", padding:"6px"}} src="https://i.imgur.com/juL1aAc.png" alt="" />
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            {token === null &&
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/register">Register</Link>
              </li>
            </>
            }

            {token !== null &&
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">Dashboard</Link>
              </li>

              <li className="nav-item">
                <span className="nav-link" onClick={logoutUser} style={{cursor:"pointer"}}>
                  Logout
                </span>
              </li>
            </>
            }

          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar