import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { apiGet } from "../api.js";
import { setValue as setPhones } from "../Redux/Slice/DigikalaSlice.jsx";
import StickyBox from "react-sticky-box";

export default function Filter() {
  const dispatch = useDispatch();
  const [allProducts, setAllProducts] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [brands, setBrands] = useState(new Map());
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [rating, setRating] = useState(new Map());
  const [category, setCategory] = useState(new Map());
  const [openBrand, setOpenBrand] = useState(false);
  const [openRating, setOpenRating] = useState(false);
  const [openCategory, setOpenCategory] = useState(false);

  const applyFilter = (products) => {
    let filtered = products;

    if (selectedBrand) {
      filtered = filtered.filter((product) => product.brand === selectedBrand);
    }
    if (selectedRating) {
      filtered = filtered.filter(
        (p) => Math.floor(p.rating) === selectedRating,
      );
    }
    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory,
      );
    }
    return filtered;
  };
  useEffect(() => {
    apiGet("https://dummyjson.com/products?limit=200")
      .then((res) => res.json())
      .then((data) => setAllProducts(data.products))
      .catch((error) => console.log(error));
  }, []);

  useEffect(() => {
    if (allProducts.length > 0) {
      const brandMap = new Map();
      const ratingMap = new Map();
      const categoryMap = new Map();
      allProducts.forEach((p) => {
        if (p.brand) {
          const prev = brandMap.get(p.brand) || 0;
          brandMap.set(p.brand, prev + 1);
        }
        if (p.rating) {
          const r = Math.floor(p.rating);
          const prev = ratingMap.get(r) || 0;
          ratingMap.set(r, prev + 1);
        }
        if (p.category) {
          const prev = categoryMap.get(p.category) || 0;
          categoryMap.set(p.category, prev + 1);
        }
      });
      setBrands(brandMap);
      setRating(ratingMap);
      setCategory(categoryMap);
    }
  }, [allProducts]);

  useEffect(() => {
    if (allProducts.length > 0) {
      const filtered = applyFilter(allProducts);
      dispatch(setPhones(filtered));
    } else if (allProducts.length === 0) {
      console.log("no products");
    }
  }, [allProducts, selectedBrand, selectedRating, selectedCategory, dispatch]);

  const handleClickBrand = (brand) => {
    setSelectedBrand(brand);
  };
  const handleClickRating = (rate) => {
    setSelectedRating(rate);
  };
  const handleClickCategory = (category) => {
    setSelectedCategory(category);
  };

  return (
    <StickyBox offsetTop={100} offsetBottom={-100}>
      <div className="flex flex-col p-2 bg-white rounded-lg gap-3 ">
        <div>
          <div
            className={`p-2 ${openBrand ? "bg-light" : "border-b"}`}
            style={{
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            onClick={() => setOpenBrand(!openBrand)}
          >
            <span>Brand</span>
            <span
              className={"transition-all"}
              style={{
                transform: openBrand ? "rotate(90deg)" : "rotate(0deg)",
              }}
            >
              ▶
            </span>
          </div>

          <div
            className="overflow-hidden transition-all duration-500"
            style={{
              height: openBrand ? "200px" : "0px",
            }}
          >
            <ul
              className="list-unstyled h-full ps-3 m-0"
              style={{
                overflowY: "auto",
                paddingRight: "8px",
              }}
            >
              {[...brands.entries()].map(([key, value], index) => (
                <li
                  key={index}
                  className={`p-2 mb-1 rounded hover:bg-light  ${selectedBrand === key ? "bg-light" : ""}`}
                  style={{
                    cursor: "pointer",
                  }}
                  onClick={() => handleClickBrand(key)}
                >
                  {key} ({value})
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div
            className={`p-2 ${openRating ? "bg-light " : "border-b"}`}
            style={{
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            onClick={() => setOpenRating(!openRating)}
          >
            <span>Rating</span>
            <span
              style={{
                transform: openRating ? "rotate(90deg)" : "rotate(0deg)",
              }}
            >
              ▶
            </span>
          </div>

          <div
            className="overflow-hidden transition-all duration-500 "
            style={{
              height: openRating ? "150px" : "0px",
            }}
          >
            <ul
              className="list-unstyled h-full ps-3 m-0"
              style={{
                height: "500px",
                overflowY: "auto",
                paddingRight: "8px",
              }}
            >
              {[...rating.entries()].map(([key, value], index) => (
                <li
                  key={index}
                  className={`p-2 mb-1 rounded hover:bg-light ${selectedRating === key ? "bg-light" : ""}`}
                  style={{
                    cursor: "pointer",
                  }}
                  onClick={() => handleClickRating(key)}
                >
                  {key} ⭐ ({value})
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <div
            className={`p-2 ${openBrand ? "bg-light" : ""}`}
            style={{
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            onClick={() => setOpenCategory(!openCategory)}
          >
            <span>Categories </span>
            <span
              style={{
                transform: openCategory ? "rotate(90deg)" : "rotate(0deg)",
              }}
            >
              ▶
            </span>
          </div>

          <div
            className="overflow-hidden transition-all duration-500 "
            style={{
              height: openCategory ? "200px" : "0px",
            }}
          >
            <ul
              className="list-unstyled h-full ps-3 m-0"
              style={{
                maxHeight: "500px",
                overflowY: "auto",
                paddingRight: "8px",
              }}
            >
              {[...category.entries()].map(([key, value], index) => (
                <li
                  key={index}
                  className={`p-2 mb-1 rounded hover:bg-light ${selectedCategory === key ? "bg-light" : ""}`}
                  style={{
                    cursor: "pointer",
                  }}
                  onClick={() => handleClickCategory(key)}
                >
                  {key} ({value})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </StickyBox>
  );
}
