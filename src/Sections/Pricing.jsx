import PricingPlan from "../Components/PricingPlan";
import SectionTitle from "../Components/SectionTitle";
import BrowserIcon from "../assets/svg/Services/BrowserIcon";
import MonitorIcon from "../assets/svg/Services/MonitorIcon";
import RollerIcon from "../assets/svg/Services/RollerIcon";
export default function Pricing() {
  return (
    <section className="Pricing px-4 py-20  md:p-20 ">
      <SectionTitle
        heading={"Check Our Pricing"}
        text={`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut
    labore et dolore magna aliquyam erat, sed diam voluptua.`}
        fontSize={"2.5rem"}
      />
      <div className="plans  flex items-center justify-center gap-4 flex-wrap my-3">
        <div className="w-full  lg:w-[33.3%]">
          <PricingPlan
            plan={"Starter"}
            price={"29,99"}
            icon={<RollerIcon />}
          />
        </div>
        <div className="w-full  lg:w-[30.3%]">
          <PricingPlan plan={"Basic"} price={"49,99"} icon={<MonitorIcon />} />
        </div>
        <div className="w-full  lg:w-[33.3%]">
          <PricingPlan plan={"Golden"} price={"59,99"} icon={<BrowserIcon />} />
        </div>
      </div>
    </section>
  );
}
