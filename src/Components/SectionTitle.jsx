
export default function SectionTitle({heading,text,fontSize}) {
  return (
    <div className="sectionTitle  text-center  md:text-start">
          <h1 className="text-[#0B093B] "
              style={{fontSize:`${fontSize}`}}
          >
        {heading}
      </h1>
      <p className="mt-1 mb-10 text-sm  text-gray-800 max-w-[650px]">
       {text}
      </p>
    </div>
  );
}
