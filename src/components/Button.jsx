// variant: "primary" ou "danger"
function Button({ variant = 'primary', children }) {
  const cores = {
    primary: 'bg-indigo-600 hover:bg-indigo-700',
    danger: 'bg-red-600 hover:bg-red-700',
  }

  return (
    <button className={`px-4 py-2 rounded text-white ${cores[variant]}`}>
      {children}
    </button>
  )
}

export default Button
