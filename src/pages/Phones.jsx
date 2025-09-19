import React, { useState } from "react";
import "./Phone.css";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Filter from "../componenets/Filter.jsx";

export default function Phones() {
  const phones = useSelector((state) => state.Digikala.value);
  const navigate = useNavigate();

  const [error] = useState(null);

  if (error) return <div>{error}</div>;
  if (!phones) {
    return <div>در حال بارگذاری...</div>;
  }

  return (
    <div className="flex ">
      <div className="col-md-10">
        <div className="row mx-auto">
          {phones.map((phone) => (
            <div className="col-md-3 mb-3" key={phone.id}>
              <div
                className="card"
                key={phone.id}
                style={{
                  background: "#fff",
                  padding: "8px",
                  border: "0.1px solid rgba(0, 0, 0, 0.1)",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                }}
                onClick={() => navigate(`/ShowPhone/${phone.id}`)}
              >
                <img
                  src={phone.thumbnail}
                  alt={phone.title}
                  style={{
                    width: "300px%",
                    height: "300px",
                    objectFit: "contain",
                    marginBottom: "8px",
                  }}
                />
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: "500",
                    marginBottom: "5px",
                    minHeight: "40px",
                  }}
                >
                  {phone.title}
                </p>

                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: "400",
                    marginBottom: "5px",
                    minHeight: "40px",
                  }}
                >
                  {phone.description}
                </p>

                <p
                  style={{
                    color: "red",
                    fontWeight: "bold",
                  }}
                >
                  {phone.price.toLocaleString("fa-IR")} تومان
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-md-2">
        <Filter />
      </div>
    </div>
  );
}
