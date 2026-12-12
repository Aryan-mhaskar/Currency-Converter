
import { useState } from "react"
import { InputBox } from "./components"
import useCurrencyInfo from "./hooks/useCurrencyInfo"

const App = () => {
  const [amount, setAmount] = useState("")
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo || {})

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    if (!amount || !currencyInfo[to]) return
    setConvertedAmount(Number(amount) * currencyInfo[to])
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-950 via-gray-900 to-purple-950 flex items-center justify-center p-4">

      <div className="w-full max-w-lg">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white mb-2">
            Currency Converter
          </h1>
          <p className="text-gray-400">
            Convert your currency instantly
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8">

          <form
            onSubmit={(e) => {
              e.preventDefault()
              convert()
            }}
          >

            {/* From Currency */}
            <div className="mb-4">
              <InputBox
                classname=""
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
              />
            </div>

            {/* Swap Button */}
            <div className="relative flex justify-center -my-1 z-10">
              <button
                type="button"
                onClick={swap}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-full shadow-lg border-4 border-gray-800 transition duration-200 active:scale-95"
              >
                ⇅ Swap
              </button>
            </div>

            {/* To Currency */}
            <div className="mt-4 mb-6">
              <InputBox
                classname=""
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>

            {/* Convert Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition duration-200 active:scale-95"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>

          </form>

        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Simple • Fast • Easy Currency Conversion
        </p>

      </div>
    </div>
  )
}

export default App
