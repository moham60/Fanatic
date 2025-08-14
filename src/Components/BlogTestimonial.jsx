import SvgComponent from "../assets/svg/Quotes";

export default function BlogTestimonial({padding}) {
  return (
    <div className=" max-w-[450px] w-full   p-4  relative"
      
    > 
      <div className={`card bg-[#0B093B] w-full  ${padding} rounded-2xl `}>
        <div className="icon absolute left-[0px] top-[-1px]">
          <SvgComponent />
        </div>
        <p className="text-white  p-4 max-w-[250px]  italic">
          Friends, such as we desire, are dreams and fables. Friendship demands
          the ability to do without it.
        </p>
        <span dir="right" className=" block mt-4  text-right text-amber-300">
          Ralph Waldo Emerson
        </span>
      </div>
    </div>
  );
}
