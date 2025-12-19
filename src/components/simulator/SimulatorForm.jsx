const SimulatorForm = ({ values, onChange, onReset }) => {
  const handleChange = (e) => {
    const { name, value } = e.target
    onChange({
      ...values,
      [name]: parseFloat(value) || 0,
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">Simulation Parameters</h2>

      <form className="space-y-4">
        {/* Pricing Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Pricing</h3>

          <div>
            <label htmlFor="buyPrice" className="block text-sm font-medium text-slate-700 mb-1">
              Buy Price
            </label>
            <input
              type="number"
              id="buyPrice"
              name="buyPrice"
              value={values.buyPrice}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label htmlFor="sellPrice" className="block text-sm font-medium text-slate-700 mb-1">
              Sell Price
            </label>
            <input
              type="number"
              id="sellPrice"
              name="sellPrice"
              value={values.sellPrice}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="0.01"
            />
          </div>
        </div>

        {/* Payment Terms Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Payment Terms</h3>

          <div>
            <label htmlFor="buyPaymentDays" className="block text-sm font-medium text-slate-700 mb-1">
              Buy Payment Days
            </label>
            <input
              type="number"
              id="buyPaymentDays"
              name="buyPaymentDays"
              value={values.buyPaymentDays}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
            />
          </div>

          <div>
            <label htmlFor="sellPaymentDays" className="block text-sm font-medium text-slate-700 mb-1">
              Sell Payment Days
            </label>
            <input
              type="number"
              id="sellPaymentDays"
              name="sellPaymentDays"
              value={values.sellPaymentDays}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
            />
          </div>
        </div>

        {/* Frequency Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Frequency</h3>

          <div>
            <label htmlFor="buyFrequency" className="block text-sm font-medium text-slate-700 mb-1">
              Buy Frequency (days)
            </label>
            <input
              type="number"
              id="buyFrequency"
              name="buyFrequency"
              value={values.buyFrequency}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
          </div>

          <div>
            <label htmlFor="sellFrequency" className="block text-sm font-medium text-slate-700 mb-1">
              Sell Frequency (days)
            </label>
            <input
              type="number"
              id="sellFrequency"
              name="sellFrequency"
              value={values.sellFrequency}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
          </div>
        </div>

        {/* Price Increase Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Price Increase</h3>

          <div>
            <label htmlFor="priceIncreaseFrequency" className="block text-sm font-medium text-slate-700 mb-1">
              Frequency (days)
            </label>
            <input
              type="number"
              id="priceIncreaseFrequency"
              name="priceIncreaseFrequency"
              value={values.priceIncreaseFrequency}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
          </div>

          <div>
            <label htmlFor="buyPriceIncrease" className="block text-sm font-medium text-slate-700 mb-1">
              Buy Price Increase (%)
            </label>
            <input
              type="number"
              id="buyPriceIncrease"
              name="buyPriceIncrease"
              value={values.buyPriceIncrease}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label htmlFor="sellPriceIncrease" className="block text-sm font-medium text-slate-700 mb-1">
              Sell Price Increase (%)
            </label>
            <input
              type="number"
              id="sellPriceIncrease"
              name="sellPriceIncrease"
              value={values.sellPriceIncrease}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="0.01"
            />
          </div>
        </div>

        {/* Initial Conditions Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Initial Conditions</h3>

          <div>
            <label htmlFor="initialCash" className="block text-sm font-medium text-slate-700 mb-1">
              Initial Cash
            </label>
            <input
              type="number"
              id="initialCash"
              name="initialCash"
              value={values.initialCash}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
            />
          </div>

          <div>
            <label htmlFor="simulationDays" className="block text-sm font-medium text-slate-700 mb-1">
              Simulation Days
            </label>
            <input
              type="number"
              id="simulationDays"
              name="simulationDays"
              value={values.simulationDays}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
          </div>
        </div>

        {/* Reset Button */}
        <button
          type="button"
          onClick={onReset}
          className="w-full bg-slate-600 hover:bg-slate-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          Reset to Defaults
        </button>
      </form>
    </div>
  )
}

export default SimulatorForm
