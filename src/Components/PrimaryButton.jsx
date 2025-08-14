
export default function PrimaryButton({btnContent,padding,width}) {
  return (
    <div
      style={{ maxWidth: `${width}px` }}
      className="hover:bg-[#580cd2] w-full bg-[#7620ff] rounded-2xl border border-[#7620ff]  ">
      <button
        className={`cursor-pointer  text-sm  w-full ${padding} text-white`}>
        {btnContent}
      </button>
    </div>
  );
}
