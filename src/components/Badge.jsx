function Badge({ children }) {
  return (
    <span className="inline-block px-2 py-1 text-xs font-bold rounded-full bg-indigo-100 text-indigo-700">
      {children}
    </span>
  )
}

export default Badge
