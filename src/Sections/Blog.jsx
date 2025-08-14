import { Element } from "react-scroll";
import SectionTitle from "../Components/SectionTitle";
import BlogCard from "../Components/BlogCard";
import BlogTestimonial from "../Components/BlogTestimonial";

export default function Blog() {
  const blogs = new Array(6).fill(1, 0, 6);
  return (
    <Element name="Blog">
      <section className="px-4 py-20 md:p-20">
        <SectionTitle
          heading={"Our Blog Stories"}
          text={`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diamOur Blog Stories
                    nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
                    erat, sed diam voluptua. At vero eos et accusam et justo duo dolores
                    et ea rebum.`}
          fontSize={"2.5rem"}
        />
        <div className="BlogCards grid  sm:grid-cols-2 gap-10 items-center lg:grid-cols-3">
          {blogs.map((blog, idx) => (
            <BlogCard key={idx} />
          ))}
        </div>
      </section>
      <section className="px-4 py-20 md:p-20 bg-[#F5F5F5]">
        <SectionTitle
          heading={"What They Say?"}
          text={`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut
        labore et dolore magna aliquyam erat, sed diam voluptua.`}
          fontSize={"2.5rem"}
        />
        <div className="testimonialCards items-center justify-center grid md:grid-cols-2 gap-2 lg:grid-cols-3">
          <BlogTestimonial  padding={"px-8 py-4"}/>
          <BlogTestimonial padding={"px-8 py-4"}  />
          <BlogTestimonial padding={"px-8 py-4"}  />
        </div>
      </section>
    </Element>
  );
}
