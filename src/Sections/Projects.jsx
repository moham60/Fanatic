import { Element } from "react-scroll";
import ProjectCard from "../Components/ProjectCard";
import PrimaryButton from "../Components/PrimaryButton";
import SectionTitle from "../Components/SectionTitle";
import SecondaryButton from "../Components/SecondaryButton";

export default function Projects() {
  return (
    <Element name="Projects">
      <section className="px-4 py-20 md:p-20">
        <SectionTitle
          heading={"Our Awesome Projects"}
          text={`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
          nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
          sed diam voluptua.`}
          fontSize={"2.5rem"}
        />
        <div className="ProjectsCards grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:flex-nowrap  mt-5">
          <ProjectCard
            imgCard={
              "https://fanatic-theme.ivkovic.me/static/media/1.a5bccf4d.png"
            }
          />
          <ProjectCard
            imgCard={
              "https://fanatic-theme.ivkovic.me/static/media/2.0f8a79af.png"
            }
          />
          <ProjectCard
            imgCard={
              "https://fanatic-theme.ivkovic.me/static/media/3.0455be02.png"
            }
          />
          <ProjectCard
            imgCard={
              "https://fanatic-theme.ivkovic.me/static/media/4.458728e0.png"
            }
          />
          <ProjectCard
            imgCard={
              "	https://fanatic-theme.ivkovic.me/static/media/5.efb4120c.png"
            }
          />
          <ProjectCard
            imgCard={
              "https://fanatic-theme.ivkovic.me/static/media/6.c1d5b81c.png"
            }
          />
        </div>
        <div className="flex justify-center">
          <PrimaryButton
            btnContent={"Load More"}
            width={"200"}
            padding={"px-10 py-3"}
          />
        </div>
      </section>
      <section className="relative py-[100px]">
        <div className="bg-[#F5F5F5] Creativity2 px-4 py-20 md:p-20">
          <div className="inner gap-40 ">
            <div className="left w-full lg:w-[40%]      flex flex-col items-center    ">
              <div className="Img     lg:w-[70%]   mb-2      flex justify-center gap-10">
                <img
                  src="https://fanatic-theme.ivkovic.me/static/media/add2.bc6cb80a.png"
                  alt=""
                  className=" w-full  rounded-2xl"
                />
              </div>
            </div>
            <div className="right flex flex-col justify-center  ml-auto  p-4 w-full   items-center lg:w-[60%]   ">
              <div >
                <h4 >A few words about company</h4>
                <SectionTitle
                  heading={"A Study of Creativity"}
                  text={
                    "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum."
                  }
                  fontSize={"2.5rem"}
                />
              </div>

              <div className="btns  w-full     justify-center lg:justify-start gap-4 flex items-center ">
                <PrimaryButton
                  btnContent={"Get Started"}
                  padding={"p-3"}
                  width={"150"}
                />
                <SecondaryButton
                  btnContent={"Contact Us"}
                  padding={"p-3"}
                  width={"170"}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Element>
  );
}
