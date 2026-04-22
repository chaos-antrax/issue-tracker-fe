interface StatsCardProps {
  title: string
  value: number | string
}

const StatsCard = ({ title, value }: StatsCardProps) => {
  return (
    <div className="space-y-2 bg-white p-4 shadow dark:bg-[#13130e]">
      <h1 className="text-md font-light">{title}</h1>
      <span className="text-4xl font-light">{value}</span>
    </div>
  )
}

export default StatsCard
