import Checkmark from "../assets/svg/Checkmark"
import PrimaryButton from "./PrimaryButton";
export default function PricingPlan({icon,price,plan}) {
  return (
    <div className="bg-white  shadow-lg rounded-2xl p-8">
      <div className="flex justify-between">
        {icon}
        <span className=" text-2xl" style={{ fontWeight: 900 }}>
          ${price}/mo
        </span>
      </div>
      <div className="type my-4">
        <span className=" text-2xl font-extrabold">{plan}</span>
        <p className="my-2 text-gray-600">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
          nonumy eirmod tempor.
        </p>
      </div>
      <div className="list my-3">
        <ul>
          <li className="flex  mt-3  items-center gap-4">
            <Checkmark />
            <span className="font-extrabold text-xl">Product Offer</span>
          </li>
          <li className="flex mt-3   items-center gap-4">
            <Checkmark />
            <span className="font-extrabold text-xl"> Offer</span>
          </li>
          <li className="flex  mt-3  items-center gap-4">
            {(plan == "Basic" || plan == "Golden") && <Checkmark />}
            <span
              className={`font-extrabold text-xl ${
                plan == "Starter" ? "ml-8" : ""
              }`}>
              Product Offer #2
            </span>
          </li>
          <li className="flex  mt-3  items-center gap-4">
            {(plan == "Basic" || plan == "Golden") && <Checkmark />}
            <span
              className={`font-extrabold text-xl ${
                plan == "Starter" ? "ml-8" : ""
              }`}>
              Product
            </span>
          </li>
          <li className="flex  mt-3  items-center gap-4">
            {plan == "Golden" && <Checkmark />}
            <span
              className={`font-extrabold text-xl ${
                plan == "Basic" || plan == "Starter" ? "ml-8" : ""
              } `}>
              Product Offer
            </span>
          </li>
        </ul>
      </div>
      <div className="btnBuy flex justify-center">
        <PrimaryButton btnContent={"Buy"} width={"120"} padding={"px-2 py-4"} />
      </div>
    </div>
  );
}
