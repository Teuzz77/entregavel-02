// Recebe um array de strings e mostra cada uma num <li>
function Lista({ itens }) {
  return (
    <ul className="m-4 list-disc pl-6">
      {itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
