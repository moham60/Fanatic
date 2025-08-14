
export default function BlogCard() {
  return (
    <div className=" bg-white  hover:opacity-70 cursor-pointer rounded-xl shadow px-8 py-4 ">
      <h3>New Office!</h3>
      <p className="text-gray-800 my-4">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
        eirmod tempor.
      </p>
      <p className=" font-bold mb-1">Luke Skywalker, 2 days ago</p>
      <span className="bg-[#C4FFFF] flex items-center justify-center p-2 rounded w-fit">
        Company
      </span>
    </div>
  );
}
