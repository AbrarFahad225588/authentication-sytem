import { useState, useEffect } from "react";
import useAxios from "../utils/useAxios";
import { jwtDecode } from "jwt-decode";

function Dashboard() {

  const [res, setRes] = useState("");
  const api = useAxios();

  const tokenData = localStorage.getItem("authTokens");
  let username = "";
//   let user_id = "";
//   let full_name = "";
//   let image = "";

  if (tokenData) {
    const token = JSON.parse(tokenData);
    const decode = jwtDecode(token.access);

    // user_id = decode.user_id;
    username = decode.username;
    // full_name = decode.full_name;
    // image = decode.image;
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/test/");
        setRes(response.data.response);
      } catch (error) {
        console.log(error);
        setRes("Something went wrong");
      }
    };

    fetchData();
  }, [api]);

  useEffect(() => {
    const fetchPostData = async () => {
      try {
        const response = await api.post("/test/");
        setRes(response.data.response);
      } catch (error) {
        console.log(error);
        setRes("Something went wrong");
      }
    };

    fetchPostData();
  }, []);

  return (
    <div className="container-fluid" style={{ paddingTop: "100px" }}>
      <div className="row">

        {/* Sidebar */}
        <nav className="col-md-2 d-none d-md-block bg-light sidebar mt-4">
          <div className="sidebar-sticky">
            <ul className="nav flex-column">

              <li className="nav-item">
                <a className="nav-link active" href="#">
                  Dashboard
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Orders
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Products
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Customers
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Reports
                </a>
              </li>

            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="col-md-9 ml-sm-auto col-lg-10 pt-3 px-4">

          <div className="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">
            <h1 className="h2">My Dashboard</h1>
            <span>Hello {username}!</span>
          </div>

          <div className="alert alert-success">
            <strong>{res}</strong>
          </div>

          <h2>Example Table</h2>

          <div className="table-responsive">
            <table className="table table-striped table-sm">

              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Position</th>
                  <th>Office</th>
                  <th>Age</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>1</td>
                  <td>John</td>
                  <td>Developer</td>
                  <td>NY</td>
                  <td>28</td>
                </tr>

                <tr>
                  <td>2</td>
                  <td>Sarah</td>
                  <td>Designer</td>
                  <td>London</td>
                  <td>24</td>
                </tr>

                <tr>
                  <td>3</td>
                  <td>David</td>
                  <td>Manager</td>
                  <td>Tokyo</td>
                  <td>35</td>
                </tr>

              </tbody>

            </table>
          </div>

        </main>
      </div>
    </div>
  );
}

export default Dashboard;