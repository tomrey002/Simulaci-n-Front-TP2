export const generarNumerosAPI = async (data) => {
  const response = await fetch("http://localhost:8000/generar-numeros", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Error al generar números");
  }

  return response.json()
};

export const generarHistogramaAPI = async (data) => {
  const response = await fetch("http://localhost:8000/generar-histograma", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Error al generar números");
  }

  return response.json()
};