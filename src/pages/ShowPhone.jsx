import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addBasket } from "../Redux/Slice/DigikalaSlice.jsx";

export default function ShowPhone() {
  const { id } = useParams();
  const [phones, setPhones] = useState(null);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("گوشی پیدا نشد");
        return res.json();
      })
      .then((data) => {
        setPhones(data);
      })
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <div>{error}</div>;
  if (!phones) return <div>در حال بارگذاری...</div>;

  const addShopping = () => {
    const product = {
      id: phones.id,
      title: phones.title,
      price: phones.price,
      thumbnail: phones.thumbnail,
    };
    dispatch(addBasket(product));
    console.log("Dispatching product:", product);
  };

  return (
    <div className="row" style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <div className="col-md-4 m-auto">
        <h2>{phones.title}</h2>
        <p>{phones.description}</p>
        <p>{phones.rating} ⭐</p>
        <p style={{ color: "red", fontWeight: "bold" }}>
          {phones.price.toLocaleString("fa-IR")} تومان
        </p>
        <div className="flex gap-2">
          <button
            onClick={addShopping}
            className="bg-rose-500 hover:bg-rose-700 text-white rounded-full py-2 px-4"
          >
            افزودن به سبد خرید
          </button>
        </div>
      </div>

      <div className="col-md-4 m-auto">
        <img
          src={phones.thumbnail}
          alt={phones.title}
          style={{ width: "500px", height: "500px" }}
        />
      </div>
    </div>
  );
}
