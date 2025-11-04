const InputField = ({ label, type, value, onChange, placeholder }) => (
  <div className="flex flex-col mb-4">
    <label className="mb-2 text-gray-600 font-medium">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="border border-gray-300 p-2 rounded-lg focus:outline-indigo-600"
    />
  </div>
);

export default InputField;
