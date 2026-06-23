import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { CiUser } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function Navbaheader() {
  const num_of_item = useSelector((state) => state.product_cart.product.reduce((acc, item) => acc + item.quantity, 0))
  return (
    

    <>
      <Navbar expand="lg" className="bg-body-tertiary fontfamily">
        <Container className="d-flex justify-content-between  align-items-center">
          <div>
            <h2 className="font-weight-bold font-family: roboto; ">
              U R S T O R E
            </h2>
          </div>

          <div>
            <Navbar.Collapse id="basic-navbar-nav d-flex flex-row">
              <Nav className="me-auto ">
                <Link to="#link" className="text-dark">
                  <CiSearch className="fs-5 ms-3 icn-hover" />
                </Link>
                <Link to="Register" className="text-dark">
                  <CiUser className="fs-5 ms-3 icn-hover" />
                </Link>
                <Link to="#link" className="text-dark">
                  <CiHeart className="fs-5 ms-3 icn-hover" />
                </Link>
                <Link to="/Cart" className="text-dark position-relative">
                  <CiShoppingCart className="fs-5 ms-3 icn-hover" />
                  {num_of_item > 0 && <span className="position-absolute size-15px top-0 start-100 translate-middle mt-1 bg-danger border border-light rounded-circle">
                    <span className="visually-hidden">New alerts</span>
                  </span>}
                </Link>
              </Nav>
            </Navbar.Collapse>
          </div>
        </Container>
      </Navbar>
    </>
  );
}
export default Navbaheader;
