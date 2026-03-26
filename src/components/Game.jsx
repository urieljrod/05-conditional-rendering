import { useState } from "react";
import { InputNumber } from "./InputNumber";
import { Message } from "./Message";
import { RestartButton } from "./RestartButton";

export const Game = () => {

  const generarNumero = () => Math.floor(Math.random() * 100) + 1;

  const [numeroSecreto, setNumeroSecreto] = useState(generarNumero());
  const [numeroUsuario, setNumeroUsuario] = useState("");
  const [mensaje, setMensaje] = useState("Adivina un número del 1 al 100");
  const [intentos, setIntentos] = useState(0);

  const verificarNumero = () => {
    const num = parseInt(numeroUsuario);

    if (!num) return;

    setIntentos(intentos + 1);

    if (num === numeroSecreto) {
      setMensaje("🎉 ¡Correcto!");
    } else if (num < numeroSecreto) {
      setMensaje("🔼 El número es mayor");
    } else {
      setMensaje("🔽 El número es menor");
    }

    setNumeroUsuario("");
  };

  const reiniciarJuego = () => {
    setNumeroSecreto(generarNumero());
    setMensaje("Nuevo juego iniciado 🚀");
    setIntentos(0);
    setNumeroUsuario("");
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h1> Adivina el Número</h1>

      <InputNumber 
        numero={numeroUsuario}
        setNumero={setNumeroUsuario}
        onCheck={verificarNumero}
      />

      <Message mensaje={mensaje} />

      <h3>Intentos: {intentos}</h3>

      <RestartButton onRestart={reiniciarJuego} />
    </div>
  );
};