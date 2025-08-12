import React, { useEffect, useState } from "react";
import Divisas from "./Divisas";

function Resultados() {
  const [fechas, setFechas] = useState([]);
  const [valores, setValores] = useState([]);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [amount, setAmount] = useState("");
  const [convertedAmount, setConvertedAmount] = useState(null);

  //grafica
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://api.frankfurter.app/2020-01-01..2024-01-01?from=USD&to=EUR"
        );
        const data = await res.json();
        if (data.rates) {
          const fechas = Object.keys(data.rates);
          const valores = fechas.map((fecha) => data.rates[fecha]["EUR"]);
          setFechas(fechas);
          setValores(valores);
        }
      } catch (error) {
        console.error("Error cargando datos históricos:", error);
      }
    };
    fetchData();
  }, []);

  //convercion
  const convert = (fromCurrency, toCurrency, amountToConvert) => {
    if (!amountToConvert || isNaN(amountToConvert)) {
      setConvertedAmount(null);
      return;
    }

    fetch(
      `https://api.frankfurter.app/latest?base=${fromCurrency}&symbols=${toCurrency}`
    )
      .then((resp) => resp.json())
      .then((data) => {
        const result = (amountToConvert * data.rates[toCurrency]).toFixed(2);
        setConvertedAmount(result);
      })
      .catch((err) => {
        console.error("Error en la conversión:", err);
      });
  };

  return (
    <div style={{ margin: "auto", width: '90vw' }}>
      <h1>Convertidor de divisas</h1>
      <Divisas
        fechas={fechas}
        valores={valores}
        from={from}
        to={to}
        amount={amount}
        convertedAmount={convertedAmount}
        setFrom={setFrom}
        setTo={setTo}
        setAmount={setAmount}
        convert={convert}
      />
    </div>
  );
}

export default Resultados;
