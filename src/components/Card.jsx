// Recebe titulo e texto por props
function Card({ titulo, texto }) {
  return (
    <div className="border border-gray-300 rounded-lg p-4 m-4">
      <h2 className="text-xl font-bold">{titulo}</h2>
      <p>{texto}</p>
    </div>
  )
}

export default Card
