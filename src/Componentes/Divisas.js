import React from "react";
import ReactECharts from "echarts-for-react";

const Divisas = ({
  fechas,
  valores,
  from,
  to,
  amount,
  convertedAmount,
  setFrom,
  setTo,
  setAmount,
  convert
}) => {
  const opciones = {
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: fechas,
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        data: valores,
        type: 'line',
        smooth: true,
        name: 'USD → EUR',
      },
    ],
  };

  return (
    <div>
      <ReactECharts option={opciones} style={{ height: '600px', width: '90%' }} />

      <div style={{ marginTop: 20 }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="Cantidad"
        />
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
        <button onClick={() => convert(from, to, amount)}>Convertir</button>

        {convertedAmount !== null && (
          <p>{amount} {from} = {convertedAmount} {to}</p>
        )}
      </div>
    </div>
  );
};

export default Divisas;
