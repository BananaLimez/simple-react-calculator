function Button({ color, symbol, line, onClick }) {
    //add onclick so it can accept onclick
  let bgColor = color ? color : "bg-gray-200";
  let borderColor = line ? line : "border-gray-400";

  return (
    <button
      onClick={onClick}
      className={`w-[80px] h-[80px] ${bgColor} ${borderColor} rounded m-2 
        border-b-5 border-r-5 text-3xl font-bold 
        active:translate-y-1 active:border-b-0 active:border-r-0`}
    >
      {symbol}
    </button>
  );
}

export default Button;
