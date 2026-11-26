// import { Tabs } from "@heroui/react";
import { Task, ImportCircle, Diagram } from "iconsax-reactjs";
function FeatureCards({ data }) {
  const { icon, title, description } = data;

  return (
    <>
      <div className="card flex mt-10 hover:shadow-gray-300 transition-all duration-400  gap-3 md:gap-5 items-center bg-card p-6  rounded-3xl  shadow-lg shadow-gray-500 hover:bg-neutral-secondary-medium">
        <div className=" bg-gray-600/70 shadow-inner shadow-black/20 w-full flex items-center justify-center py-3 rounded-4xl">
          {" "}
          <Task
            size="80"
            color="white"
            className={`${icon === "Task" ? "flex" : "hidden"} w-10 md:w-auto`}
          />
          <ImportCircle
            size="80"
            color="white"
            className={`${icon === "ImportCircle" ? "flex" : "hidden"} w-10 md:w-auto`}
          />
          <Diagram
            size="80"
            color="white"
            className={`${icon === "Diagram" ? "flex" : "hidden"} w-10 md:w-auto`}
          />
        </div>
        <div className="py-3">
          <h3 className="font-serif lg:text-2xl text-accent text-xl md:text-3xl mb-2">
            {title}
          </h3>
          <p className="text-lg ">{description}</p>
        </div>
      </div>
    </>
  );
}

export default FeatureCards;
