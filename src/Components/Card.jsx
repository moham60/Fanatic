
export default function Card({icon,title,paragraph}) {
  return (
    <div className="p-5 cursor-pointer ease-in-out transition-all duration-700 hover:scale-105 rounded bg-white shadow">
      {icon}
      <h2 className="font-bold my-4">{title}</h2>
      <p>{ paragraph}</p>
    </div>
  )
}
