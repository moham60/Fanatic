
export default function SecondaryButton({ btnContent, padding,width }) {
  return (
    <div style={{ maxWidth: `${width}px` }} className="w-full" >
      <button
        className={`cursor-pointer  hover:border-[#7620ff]  w-full  ${padding} text-gray-400  bg-transparent rounded-2xl border border-gray-400 `}>
        {btnContent}
      </button>
    </div>
  );
}
