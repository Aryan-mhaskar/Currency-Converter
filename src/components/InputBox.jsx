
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
        <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full p-5 bg-white rounded-xl shadow-md border border-gray-200 ${classname}`}>

            {/* Amount Input */}
            <div className="flex flex-col gap-2 w-full sm:w-1/2">
                <label
                    htmlFor={amountId}
                    className="text-sm font-medium text-gray-600"
                >
                    {label}
                </label>

                <input
                    id={amountId}
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    disabled={amountDisable}
                    onChange={(e) =>
                        onAmountChange && onAmountChange(Number(e.target.value))
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg outline-none text-gray-800 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                />
            </div>

            {/* Currency Selection */}
            <div className="flex flex-col gap-2 w-full sm:w-1/2">
                <p className="text-sm font-medium text-gray-600">
                    Currency Type
                </p>

                <select
                    value={selectCurrency}
                    disabled={currencyDisable}
                    onChange={(e) =>
                        onCurrencyChange && onCurrencyChange(e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg outline-none text-gray-800 text-base cursor-pointer focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                >
                    {currencyOptions.map((currency) => (
                        <option key={currency} value={currency}>
                            {currency.toUpperCase()}
                        </option>
                    ))}
                </select>
            </div>

        </div>
    )
}

export default InputBox
