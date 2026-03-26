export const InputNumber = ({ numero, setNumero, onCheck }) => {
  return (
    <div>
      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        placeholder="Escribe un número"
      />
      <button onClick={onCheck}>
        Probar
      </button>
    </div>
  );
};