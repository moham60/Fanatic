
export default function ProjectCard({imgCard}) {
  return (
    <div className="py-10 text-center">
      <div className="image cursor-pointer relative group">
        <img className="rounded   w-full" src={imgCard} alt="" />
        <div className="absolute bg-[#ffffff8f] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out inset-0"></div>
      </div>

      <h3 className="my-4 text-2xl ">Awesome Project</h3>
      <p>
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
        eirmod tempor.
      </p>
    </div>
  );
}
