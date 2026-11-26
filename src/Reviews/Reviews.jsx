import Reveal from "../Reveal";
import ReviewCard from "./ReviewCard";

function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      job: "UI Designer",
      rating: 5,
      review:
        "TaskFlow completely changed the way I organize my daily work. I can easily manage multiple projects, prioritize important tasks, and keep track of deadlines without feeling overwhelmed. It's simple, intuitive, and exactly what I needed!",
    },
    {
      id: 2,
      name: "Ahmed Ali",
      job: "Frontend Developer",
      rating: 4,
      review:
        "I've tried several task management tools, but TaskFlow stands out because of its clean interface and powerful features. It helps me stay focused, organize my development tasks, and manage my time much more efficiently.",
    },
    {
      id: 3,
      name: "Emily Brown",
      job: "Project Manager",
      rating: 4,
      review:
        "TaskFlow has made a huge difference in how our team collaborates. We can easily track project progress, assign tasks, and stay updated on deadlines. It has improved our team's productivity and made project management much easier.",
    },
  ];

  return (
    <section
      id="reviews"
      className="md:section-spaces px-10 py-12  bg-linear-to-br from-line via-bg-alt to-line text-white flex flex-col gap-13 items-center"
    >
      <Reveal>
        <div className="flex flex-col  justify-center items-start">
          <h2 className="md:headline font-serif text-center mb-2 text-3xl font-bold">
            What People Say
          </h2>
          <span className="text-lg text-start md:text-center  md:text-xl text-gray-400 ">
            Don't just take our word for it — see what our users have to say
            about their TaskFlow experience.{" "}
          </span>
        </div>
      </Reveal>

      <Reveal>
        <div className="flex flex-col justify-center items-center gap-4 md:w-full w-80">
          {reviews.map((rev) => (
            <Reveal key={rev.id}>
              <ReviewCard rev={rev} />
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Reviews;
