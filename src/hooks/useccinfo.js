import { useEffect, useState } from "react";

function usecurrency(currency) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
      .then((res) => res.json())
      .then((res) => setData(res.rates))
      .catch(() => setData({}));
  }, [currency]);

  return data;
}

export default usecurrency;
