export const Message = ({ mensaje }) => {

  return (
    <h2>
      {mensaje === "🎉 ¡Correcto!"
        ? "✅ " + mensaje
        : mensaje}
    </h2>
  );
};