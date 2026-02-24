
import { useId } from "react";

function Inputbox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountdisable = false,
  currencydisable = false,
}) {
  const amtInpId = useId();

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "12px",
        borderRadius: "8px",
        fontSize: "14px",
        display: "flex",
        gap: "10px",
      }}
    >
      {/* LEFT */}
      <div style={{ width: "50%" }}>
        <label
          htmlFor={amtInpId}
          style={{
            color: "rgba(0,0,0,0.4)",
            marginBottom: "8px",
            display: "inline-block",
          }}
        >
          {label}
        </label>

        <input
          id={amtInpId}
          type="number"
          min="0"
          placeholder="Amount"
          disabled={amountdisable}
          value={amount ?? ""}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          style={{
            outline: "none",
            width: "100%",
            backgroundColor: "transparent",
            padding: "6px 0",
            border: "none",
            fontSize: "16px",
          }}
        />
      </div>

      {/* RIGHT */}
      <div
        style={{
          width: "50%",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-end",
          textAlign: "right",
        }}
      >
        <p
          style={{
            color: "rgba(0,0,0,0.4)",
            marginBottom: "8px",
            width: "100%",
          }}
        >
          Currency Type
        </p>

        <select
          value={selectCurrency}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          disabled={currencydisable}
          style={{
            borderRadius: "8px",
            padding: "6px",
            backgroundColor: "#f3f4f6",
            cursor: "pointer",
            outline: "none",
            border: "none",
            fontWeight: "bold",
          }}
        >
          {currencyOptions.length === 0 ? (
            <option>Loading...</option>
          ) : (
            currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {currency.toUpperCase()}
              </option>
            ))
          )}
        </select>
      </div>
    </div>
  );
}

export default Inputbox;
