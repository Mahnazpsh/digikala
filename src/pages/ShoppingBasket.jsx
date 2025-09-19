import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { removeFromBasket } from "../Redux/Slice/DigikalaSlice.jsx";

export default function ShoppingBasket() {
  const items = useSelector((state) => state.Digikala.basket);
  const dispatch = useDispatch();
  console.log(items);

  const DeleteProduct = (id) => {
    dispatch(removeFromBasket(id));
  };

  if (items.length === 0) return <div>سبد خرید خالی است</div>;

  return (
    <div className="flex justify-end gap-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="border-2 rounded-4 hover:shadow-2xl transition"
        >
          <img src={item.thumbnail} alt={item.title} className="" />
          <div>
            <h3 className="px-4 text-xl">{item.title}</h3>
            <p className="px-4 py-4 text-rose-500">
              {item.price.toLocaleString("fa-IR")} تومان
            </p>
            <div className={"flex justify-end mb-4 px-2"}>
              <button
                onClick={() => DeleteProduct(item.id)}
                className=" text-white p-2 rounded-full bg-rose-400 hover:bg-rose-500"
              >
                حذف از سبد خرید
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
