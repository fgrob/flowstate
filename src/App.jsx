import { useState, useEffect } from 'react'
import Company from './lib/models/Company'
import Simulator from './lib/models/Simulator'
import CashFlowChart from './components/charts/CashFlowChart'
import SimulatorForm from './components/simulator/SimulatorForm'
import LogsTable from './components/simulator/LogsTable'

const defaultValues = {
  buyPrice: 43,
  sellPrice: 50,
  buyPaymentDays: 30,
  sellPaymentDays: 45,
  buyFrequency: 8,
  sellFrequency: 8,
  priceIncreaseFrequency: 21,
  buyPriceIncrease: 0.03,
  sellPriceIncrease: 0.04,
  initialCash: 90,
  simulationDays: 180,
}

function App() {
  const [params, setParams] = useState(defaultValues)
  const [simulationData, setSimulationData] = useState(null)
  const [logs, setLogs] = useState([])

  useEffect(() => {
    runSimulation(params)
  }, [params])

  const runSimulation = (values) => {
    const company = new Company(values.initialCash)
    const simulator = new Simulator(
      company,
      values.buyPrice,
      values.buyPaymentDays,
      values.buyFrequency,
      values.sellPrice,
      values.sellPaymentDays,
      values.sellFrequency,
      values.priceIncreaseFrequency,
      values.buyPriceIncrease,
      values.sellPriceIncrease
    )

    simulator.simulate(values.simulationDays)
    setSimulationData(company.data)
    setLogs(simulator.log)
  }

  const handleReset = () => {
    setParams(defaultValues)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">FlowState</h1>
          <p className="text-slate-600">Cash Flow Simulator & Financial Analyzer</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <SimulatorForm
              values={params}
              onChange={setParams}
              onReset={handleReset}
            />
          </div>

          {/* Chart Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Cash Flow Projection</h2>
              {simulationData && <CashFlowChart data={simulationData} />}
            </div>
          </div>
        </div>

        {/* Logs Table */}
        {logs.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Transaction Log</h2>
            <LogsTable logs={logs} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
