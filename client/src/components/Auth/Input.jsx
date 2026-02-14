// eslint-disable-next-line react/prop-types
const Input = ({ name, title, type, placeholder, handleChange }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-1 mb-1.5">
        {title}
      </label>
      <input
        name={name}
        onChange={handleChange}
        type={type}
        id={name}
        className="w-full px-4 py-3 text-1 bg-2 border border-5 rounded-xl focus:ring-2 focus:ring-3 focus:border-3 outline-none transition-all duration-200 placeholder:text-9/50"
        placeholder={placeholder}
        required
      />
    </div>
  );
};

export default Input;
