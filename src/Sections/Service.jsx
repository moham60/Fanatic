import { Element } from "react-scroll";
import img1 from "../assets/img/clients/logo01.svg"
import img2 from "../assets/img/clients/logo02.svg";
import img3 from "../assets/img/clients/logo03.svg";
import img4 from "../assets/img/clients/logo04.svg";
import img5 from "../assets/img/clients/logo05.svg";
import img6 from "../assets/img/clients/logo06.svg";
import Card from "../Components/Card";
import BrowserIcon from "../assets/svg/Services/BrowserIcon";
import MonitorIcon from "../assets/svg/Services/MonitorIcon";
import PrinterIcon from "../assets/svg/Services/PrinterIcon";
import RollerIcon from "../assets/svg/Services/RollerIcon";
import SectionTitle from "../Components/SectionTitle";
import PrimaryButton from './../Components/PrimaryButton';
import SecondaryButton from './../Components/SecondaryButton';

export default function Service() {
  return (
    <Element name="Services">
      <section className="px-4 py-20 md:p-20 flex items-center flex-col sm:flex-row gap-20 justify-center bg-[#F5F5F5]">
        <div className="service cursor-pointer max-w-[450px]">
          <img src={img1} className="w-full" alt="" />
        </div>
        <div className="service cursor-pointer max-w-[450px]">
          <img src={img2} className="w-full" alt="" />
        </div>
        <div className="service cursor-pointer max-w-[450px]">
          <img src={img3} className="w-full" alt="" />
        </div>
        <div className="service cursor-pointer max-w-[450px]">
          <img src={img4} className="w-full" alt="" />
        </div>
        <div className="service cursor-pointer max-w-[450px]">
          <img src={img5} className="w-full" alt="" />
        </div>
        <div className="service cursor-pointer max-w-[450px]">
          <img src={img6} className="w-full" alt="" />
        </div>
      </section>
      <section className="px-4 pt-20 md:p-28 min-h-screen">
        <SectionTitle
          heading={"Our Awesome Services"}
          text={`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
                 nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
                 sed diam voluptua.`}
          fontSize={"2.5rem"}
        />
        <div className="servicesCards grid  md:grid-cols-2 gap-4 sm:flex-nowrap lg:grid-cols-4 mt-5">
          <Card
            icon={<RollerIcon />}
            title={"Graphic Design"}
            paragraph={
              "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua."
            }
          />
          <Card
            icon={<MonitorIcon />}
            title={"Web Design"}
            paragraph={
              "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore."
            }
          />
          <Card
            icon={<BrowserIcon />}
            title={"Development"}
            paragraph={
              "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat."
            }
          />
          <Card
            icon={<PrinterIcon />}
            title={"Print"}
            paragraph={
              "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor."
            }
          />
        </div>
      </section>
      <section className="Creativity  relative py-[100px]  ">
        <div className="bg-[#F5F5F5] px-4 py-20 md:p-20 ">
          <div className=" inner gap-40 ">
            <div className="left   ">
              <h4>A few words about company</h4>
              <SectionTitle
                heading={"A Study of Creativity"}
                text={
                  "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum."
                }
                fontSize={"2.5rem"}
              />
              <div className="btns  justify-center md:justify-start gap-4 flex items-center ">
                <PrimaryButton
                  btnContent={"Get Started"}
                  padding={"p-3"}
                  width={"150"}
                />
                <SecondaryButton
                  btnContent={"Contact Us"}
                  padding={"p-3"}
                  width={"150"}
                />
              </div>
            </div>
            <div className="right w-[90%] lg:w-[40%]     flex flex-col items-center    ">
              <div className="topImg   w-[50%]  lg:w-[70%]   mb-2      flex justify-center gap-10">
                <img
                  src="	https://fanatic-theme.ivkovic.me/static/media/1.ff5a8a0f.png"
                  alt=""
                  className=" w-full  rounded-2xl"
                />
                <img
                  src="	https://fanatic-theme.ivkovic.me/static/media/2.bf428a23.png"
                  alt=""
                  className=" w-full   rounded-2xl"
                />
              </div>
              <div className="bottomImg  w-[50%]   lg:w-[80%]     my-2 flex justify-center gap-10">
                <img
                  src="
                  	https://fanatic-theme.ivkovic.me/static/media/3.0fb8f7f8.png"
                  alt=""
                  className=" w-full lg:w-full   rounded-2xl"
                />
                <img
                  src="	https://fanatic-theme.ivkovic.me/static/media/4.bff77eac.png"
                  alt=""
                  className=" w-full lg:w-full  rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Element>
  );
}
