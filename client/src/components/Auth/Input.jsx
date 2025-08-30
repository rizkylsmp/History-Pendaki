const Input = ({ name, title, type, placeholder, handleChange }) => {
  return (
    <div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          {title}
        </label>
        <input
          name={name}
          onChange={handleChange}
          type={type}
          id={type}
          className="w-full px-4 py-2 mt-1 text-gray-900 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          placeholder={placeholder}
          required
        />
      </div>
    </div>
  );
};

export default Input;
