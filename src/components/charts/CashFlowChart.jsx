import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const CashFlowChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="day"
          label={{ value: 'Day', position: 'insideBottom', offset: -5 }}
          stroke="#64748b"
        />
        <YAxis
          label={{ value: 'Amount', angle: -90, position: 'insideLeft' }}
          stroke="#64748b"
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: '8px'
          }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="cash"
          stroke="#3b82f6"
          name="Cash"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="accountsReceivable"
          stroke="#10b981"
          name="Accounts Receivable"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="accountsPayable"
          stroke="#ef4444"
          name="Accounts Payable"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default CashFlowChart
