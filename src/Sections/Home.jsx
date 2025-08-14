import { Element } from "react-scroll";
import HeaderImg from "../assets/img/imgHeader.png";
import SvgComponent from "../assets/svg/Dots";
import BlogTestimonial from "../Components/BlogTestimonial";
import PrimaryButton from "../Components/PrimaryButton";
import SectionTitle from "../Components/SectionTitle";
export default function Home() {
  return (
    <Element name="Home">
      <section className="pt-[80px] pb-10 px-10 flex gap-6 flex-col-reverse lg:flex-row items-center justify-center  min-h-screen">
        <div className="left flex flex-col items-center lg:items-start w-[100%] lg:w-[40%]">
       
          <SectionTitle
            heading={"We are Digital Agency."}
            text={`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat, sed diam voluptua. At vero eos et accusam et justo duo dolores
            et ea rebum.`}
            fontSize={"3.2rem"}
          />
          <PrimaryButton
            btnContent={"Get Started"}
            padding={"p-[10px]"}
            width={"200"}
          />
        </div>
        <div className="right w-full  justify-center  flex items-center gap-4 p-8 relative md:w-[50%] mt-6 mb-8 sm:mb-0">
          <div className="img relative top-20 sm:top-0  z-4">
            <img src={HeaderImg} className="w-full    rounded" alt="header" />
          </div>
          <div className="absolute top-0  max-w-[450px] left-[10px] lg:left-[0]  z-10 lg:bottom-18">
            <BlogTestimonial padding={"p-4"}  />
          </div>
          <div className="absolute   right-0 sm:right-[-20px] md:right-[-25px]">
            {" "}
            <SvgComponent />
          </div>
        </div>
      </section>
    </Element>
  );
}
