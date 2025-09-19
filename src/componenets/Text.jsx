export default function Text({
  className,
  placeholder,
  changeHandler,
  value,
  type = "text",

  children = <></>,
}) {
  return (
    <div className="w-full h-full border flex px-2 gap-2  items-center rounded">
      <input
        type={type}
        value={value}
        className={`px-2 h-full w-full peer ${className}`}
        placeholder={placeholder}
        onChange={changeHandler}
      />
      {children}
    </div>
  );
}
