import React from "react";
import "./Header.css";
import { useNavigate } from "react-router-dom";
import Search from "./Search.jsx";
import Basket from "./svg/Basket.jsx";
import Login from "./svg/Login.jsx";

function Header() {
  const navigate = useNavigate();

  return (
    <header
      className={
        "px-5 py-3 mb-5 fixed z-10 left-0 right-0 top-0 bg-white rounded-b-lg"
      }
    >
      <div
        className={
          "flex items-center [aria h-12 text-center justify-center gap-2"
        }
      >
        <Basket />
        <div
          onClick={() => {
            navigate("/login");
          }}
          className="flex peer justify-center text-center items-center px-4 h-full rounded-xl transition hover:shadow-lg gap-2 border whitespace-nowrap"
        >
          <small>ورود | ثبت نام</small>
          <Login />
        </div>
        <Search />
        <img
          className={"h-7 px-2 peer-hover:animate-bounce"}
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Digikala_logo_%28farsi%29.svg/2560px-Digikala_logo_%28farsi%29.svg.png"
          alt="لوگوی دیجیکالا"
          onClick={() => navigate("/")}
        />
        {/*<button*/}
        {/*    onClick={emptyCart}*/}
        {/*    className="bg-red-500 hover:bg-red-700 text-white rounded-full py-2 px-4"*/}
        {/*>*/}
        {/*    خالی کردن سبد خرید*/}
        {/*</button>*/}
      </div>
    </header>
  );
}

export default Header;
