import { RiDeleteBin3Line } from "react-icons/ri";

const CartContent = () => {
  const cartProducts = [
    {
      ProductId: 1,
      name: "T-Shirt",
      size: "M",
      color: "Red",
      quantity: "2",
      price: 249,
      image: "https://picsum.photos/200?random=1",
    },
    {
      ProductId: 2,
      name: "Pant",
      size: "M",
      color: "Blue",
      quantity: "1",
      price: 399,
      image: "https://picsum.photos/200?random=1",
    },
  ];

  return (
    <div>
      {cartProducts.map((item, index) => (
        <div
          key={index}
          className="flex items-stretch justify-between py-4 border-b"
        >
          <div className="flex items-start">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-24 object-cover rounded mr-4"
            />
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500">
                Size: {item.size} | Color: {item.color}
              </p>
              <div className="flex items-center mt-2">
                <button className="border rounded px-2 py-1 text-xl font-medium">
                  -
                </button>
                <span className="mx-4">{item.quantity}</span>
                <button className="border rounded px-2 py-1 text-xl font-medium">
                  +
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end justify-between">
            <p className="font-medium">
              ₹{(item.price * item.quantity).toFixed(2)}
            </p>
            <button className="cursor-pointer">
              <RiDeleteBin3Line className="h-6 w-6 text-gray-500 hover:text-red-500" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContent;
