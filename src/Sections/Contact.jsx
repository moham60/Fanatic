
import { Element } from 'react-scroll';
import PrimaryButton from '../Components/PrimaryButton';
import SectionTitle from './../Components/SectionTitle';
export default function Contact() {
  return (
    <Element name="Contact">
      <section className="px-4 py-20 md:p-20 bg-[#F5F5F5]">
        <SectionTitle
          heading={"Let's get in touch"}
          text={`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut
labore et dolore magna aliquyam erat, sed diam voluptua.`}
          fontSize={"2rem"}
        />
        <div className="flex flex-col justify-center md:flex-row items-center gap-20">
          <div className="left w-full md:w-[60%]">
            <form>
              <div className="inpt">
                <label htmlFor="name">First name:</label>
                <input
                  type="text"
                  id="name"
                  className="border-t-0 outline-0 border-b border-b-gray-400 w-full"
                />
              </div>
              <div className="inpt my-3">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  className="border-t-0 outline-0 border-b border-b-gray-400 w-full"
                />
              </div>
              <div className="inpt my-3">
                <label htmlFor="subject">Subject:</label>
                <input
                  type="text"
                  id="subject"
                  className="border-t-0 outline-0 border-b border-b-gray-400 w-full"
                />
              </div>
              <div className="inpt my-3">
                <label htmlFor="Message">Message:</label>
                <textarea
                  id="message"
                  rows={"5"}
                  
                  className="border-t-0  outline-0 border-b border-b-gray-400 w-full"
                />
              </div>
              <div className=" md:w-[50%] mt-10">
                <PrimaryButton
                  btnContent={"Send Message"}
                  width={"200px"}
                  padding={"p-4"}
                />
              </div>
            </form>
          </div>
          <div className="right w-full md:w-[40%] flex justify-center items-center gap-4">
            <div className="leftImg flex items-center flex-col gap-4">
              <img
                src="	https://fanatic-theme.ivkovic.me/static/media/contact-1.5a2e06c6.png"
                alt=""
                className="rounded-xl"
              />
              <img
                src="	https://fanatic-theme.ivkovic.me/static/media/contact-2.63746e52.png"
                alt=""
                className="rounded-xl"
              />
            </div>
            <div className="right">
              <img
                src="	https://fanatic-theme.ivkovic.me/static/media/contact-3.a6ee4077.png"
                alt=""
                className="rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </Element>
  );
}
