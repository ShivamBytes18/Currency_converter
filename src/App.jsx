import { useEffect } from "react";
import { useState } from "react";
import Inputbox from "./component/Inputbox";
import usecurrency from "./hooks/useccinfo";

function App() {
  useEffect(() => {
  document.body.style.margin = "0";
  document.body.style.padding = "0";
  document.body.style.overflow = "hidden";
}, []);


  const [amount, setamount] = useState(1);
  const [from, setfrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmt, setconvertedAmt] = useState(0);

  const currencyInfo = usecurrency(from);
  const options = Object.keys(currencyInfo || {});

  const swap = () => {
    const tempFrom = from;
    const tempAmount = amount;

    setfrom(to);
    setTo(tempFrom);
    setamount(convertedAmt);
    setconvertedAmt(tempAmount);
  };

  const convert = () => {
    if (!currencyInfo[to]) return;
    setconvertedAmt(Number(amount) * currencyInfo[to]);
  };

  return (
   <div
  style={{
    position: "fixed",
    inset: 0,
    backgroundImage:
      "url('https://img.freepik.com/free-vector/global-currency-background_115579-405.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>


      <div
        style={{
          width: "420px",
          padding: "20px",
          borderRadius: "10px",
          backgroundColor: "rgba(255,255,255,0.3)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "26px",
            fontWeight: "bold",
          }}
        >
          💱 Currency Converter
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          {/* FROM */}
          <Inputbox
            label="From"
            amount={amount}
            currencyOptions={options}
            selectCurrency={from}
            onAmountChange={(amt) => setamount(amt)}
            onCurrencyChange={(cur) => setfrom(cur)}
          />

          {/* SWAP */}
          <div style={{ textAlign: "center", margin: "12px 0" }}>
            <button
              type="button"
              onClick={swap}
              style={{
                padding: "6px 14px",
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              🔄 Swap
            </button>
          </div>

          {/* TO */}
          <Inputbox
            label="To"
            amount={convertedAmt}
            currencyOptions={options}
            selectCurrency={to}
            onCurrencyChange={(cur) => setTo(cur)}
            amountdisable
          />

          {/* SUBMIT */}
          <button
            type="submit"
            style={{
              width: "100%",
              marginTop: "12px",
              padding: "12px",
              backgroundColor: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Convert {from.toUpperCase()} → {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;



