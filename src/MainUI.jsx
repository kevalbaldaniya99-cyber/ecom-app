import React, { useState, useEffect } from "react";
import ListGroup from "react-bootstrap/ListGroup";
import axios from "axios";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";
import { GoStarFill } from "react-icons/go";
import Spinner from "react-bootstrap/Spinner";
import { useDispatch } from 'react-redux';
import { addToCart } from "./Reducer/product_cart";
import { increment } from "./Reducer/cnt_cart";



export default function MainUI() {
  const navigate = useNavigate();
  
  // State variables
  const [catdata, setcatdata] = useState([]);
  const [products, setProducts] = useState([]); // Kept strictly for storing the products array
  const [activeCategory, setActiveCategory] = useState(""); // Holds selected category slug
  const [navigating, setnavigating] = useState(false);

  // 1. Fetch Categories once on mount
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/categories")
      .then(function (response) {
        setcatdata(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  // 2. Fetch Products dynamically when activeCategory changes
  useEffect(() => {
    let url = "https://dummyjson.com/products?limit=194"; // Default url (All products)
    
    if (activeCategory) {
      url = `https://dummyjson.com/products/category/${activeCategory}`; // Target category url
    }

    axios
      .get(url)
      .then(function (response) {
        setProducts(response.data.products || []);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, [activeCategory]); // Triggers automatically whenever a category is clicked

  const dispatch = useDispatch();

  const hanldeBuyNow = (id) => {
    setnavigating(true);
    setTimeout(() => {
      navigate(`/product/${id}`);
    }, 1200);
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    navigate(`/product/${item.id}`);
  };




  return (
    <>
      {/* Loader */}
      {navigating && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          display: "flex", 
          flexDirection: "column",
          justifyContent: "center", 
          alignItems: "center",
          zIndex: 9999
        }}>
          <Spinner animation="border" variant="secondary" role="status" style={{ width: '3rem', height: '3rem' }} />
          <h5 className="mt-3 text-secondary">Loading...</h5>
        </div>
      )}

      <section className="w-100 h-100 bg-beige">
        <div className="w-100 h-100 row mx-0">
          
          {/* Left Side: Sidebar */}
          <div className="overflowscroll col-12 col-md-3">
            <ListGroup className="pt-2">
              {/* Reset Button: clicking this brings back all default products */}
              <div className="w-100 p-2">
                <button 
                  className={`text-center w-100 p-2 custom-btn ${!activeCategory ? 'buy-btn' : ''}`}
                  onClick={() => setActiveCategory("")}
                >
                  All Products
                </button>
              </div>

              {catdata?.map((item, index) => {
                // DummyJSON returns objects with slug and name
                const categorySlug = item.slug || item;
                const categoryName = item.name || item;

                return (
                  <div key={index} className="w-100 p-2">
                    <button 
                      className={`text-center w-100 p-2 custom-btn ${activeCategory === categorySlug ? 'buy-btn' : ''}`} 
                      onClick={() => setActiveCategory(categorySlug)}
                    >
                      {categoryName}
                    </button>
                  </div>
                );
              })}
            </ListGroup>
          </div>

          {/* Right Side: Products Grid */}
          <div className="overflowscroll col-12 col-md-9">
            <div className="row pt-2">
              {products.map((item, index) => {
                let price = parseInt(item.price);
                let rating = item.rating;
                let color;

                if (rating >= 4.5) color = "#038d63";
                else if (rating >= 4.0) color = "#30d3a2";
                else if (rating >= 3.0) color = "#d9db42";
                else color = "#eb2019";

                return (
                  <div key={index} className="col-6 col-md-4 col-lg-3 flex-wrap py-2">
                    <Card className="cardhover" style={{ width: "100%", height: "100%", padding: "10px" }}>
                      <Card.Img variant="center" className="mb-1" src={item.thumbnail} />
                      <div className="ps-3">
                        <p className="mb-1 fs-6 title-text-adjust text-left">
                          <b>{item.title}</b>
                        </p>
                      </div>
                      <div className="ps-3">
                        <div className="text-left">
                          <div className="p-1">
                            <span className="font-weight text-left me-2 fs-5">
                              ${price}
                            </span>
                          </div>
                          <div>
                            <span className="border py-1 px-1 rounded rounded-pill capsule">
                              <b className="p-1">
                                <span style={{ color: color }}>
                                  {item.rating} <GoStarFill />
                                </span>
                                 / 5.00
                              </b>
                            </span>
                          </div>
                        </div>
                      </div>
                      <Card.Body className="text-center">
                        <button onClick={() => handleAddToCart(item)} className="custom-btn2">
                          ADD TO CART
                        </button>
                      </Card.Body>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}