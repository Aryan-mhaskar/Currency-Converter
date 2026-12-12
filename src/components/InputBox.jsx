import { useId } from "react"

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    classname = ""
}) {
    const amountId = useId()
    return (
        <div>

            <div>
                <label htmlFor={amountId}>{label}</label>
                <input
                    id={amountId}
                    type="number"
                    placeholder="amount"
                    value={amount}
                    disabled={amountDisable}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>

            <div>
                <p>Currency Type</p>
                <select
                    value={selectCurrency}
                    disabled={currencyDisable}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                >
                    {currencyOptions.map((Currency) => (
                        <option key={Currency} value={Currency}>
                            {Currency}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default InputBox
