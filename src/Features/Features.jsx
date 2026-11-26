import Reveal from "../Reveal";
import FeatureCards from "./FeatureCards";
function Features() {
  const features = [
    {
      id: 1,
      icon: "Task",
      title: "Your Tasks, Your Way",
      description:
        "Bring all your tasks together in one organized space. Create, customize, and manage your workflow exactly how you like it.",
    },
    {
      id: 2,
      icon: "ImportCircle",
      title: "Focus on What Matters",
      description:
        "Stop wasting time deciding what comes next. Set priorities, tackle important tasks first, and keep your focus where it belongs.",
    },
    {
      id: 3,
      icon: "Diagram",
      title: "See Your Progress Grow",
      description:
        "Turn your daily efforts into visible achievements. Track completed tasks, celebrate small wins, and see how far you've come.",
    },
  ];

  return (
    <section
      id="features"
      className="section-spaces bg-linear-to-br from-gray-500 via-bg-alt to-slate-900 text-white flex flex-col gap-6 items-center"
    >
      <Reveal>
        <div className="flex flex-col  justify-center items-center">
          <h2 className="md:headline font-serif text-center mb-2 text-4xl font-bold">
            Explore Features
          </h2>
          <span className="text-lg text-center md:text-xl text-gray-400 ">
            Everything you need to stay productive.
          </span>
        </div>
      </Reveal>
      <Reveal>
        <div className="grid grid-cols-1 w-80   lg:grid-cols-3  gap-8 justify-center items-center  md:w-full">
          {features.map((data) => (
            <FeatureCards key={data.id} data={data} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Features;
