import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setValue as setPhones } from "../Redux/Slice/DigikalaSlice.jsx";
import { apiGet } from "../api.js";
import Text from "./Text.jsx";

export default function Search() {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    if (value) handleSearch();
  }, [value]);

  const handleSearch = () => {
    apiGet(`https://dummyjson.com/products/search?q=${value}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("گوشی پیدا نشد");
        }
        return res.json();
      })
      .then((data) => {
        dispatch(setPhones(data.products));
      });
  };

  return (
    <>
      <Text>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
          onClick={() => handleSearch()}
        >
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
        </svg>
      </Text>
    </>
  );
}
