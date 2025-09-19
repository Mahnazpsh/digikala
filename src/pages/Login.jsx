import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setUser } from "../Redux/Slice/DigikalaSlice.jsx";
import { useDispatch } from "react-redux";
import Text from "../componenets/Text.jsx";
import LoginSvg from "../componenets/svg/Login.jsx";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (!name || !email) {
      alert("Please enter both name and email");
      return;
    } else if (email.length < 8) {
      alert("min letters must be at least 4 letters ");
      return;
    }
    const userData = { name, email, id: Date.now() };
    dispatch(setUser(userData));
    navigate("/");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100%", minHeight: "calc(100vh - 120px)" }}
    >
      <form
        onSubmit={handleLogin}
        className="flex align-items-center w-1/3 flex-col gap-4 p-4 rounded shadow bg-white"
      >
        <h2 className="text-black text-3xl"> Login </h2>

        <Text
          placeholder="Name"
          className={"p-2"}
          value={name}
          changeHandler={(e) => setName(e.target.value)}
        >
          <LoginSvg />
        </Text>

        <Text
          type="email"
          value={email}
          placeholder="...@gmail.com"
          className={"p-2"}
          changeHandler={(e) => setEmail(e.target.value)}
        />

        <button
          className="bg-rose-500 text-white rounded w-50 h-10  hover:animate-pulse transition-all"
          type={"submit"}
        >
          Login
        </button>
      </form>
    </div>
  );
}
