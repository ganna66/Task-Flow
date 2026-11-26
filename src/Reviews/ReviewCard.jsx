// import { Person } from "@gravity-ui/icons";
import { Avatar } from "@heroui/react";
import { User } from "iconsax-reactjs";
function ReviewCard({ rev }) {
  const { name, job, rating, review } = rev;
  return (
    <>
      <figure className="transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-xl md:max-w-3xl w-full bg-white/5  backdrop-blur border-line p-5 rounded-bl-4xl rounded-tr-4xl">
        <blockquote>
          <p className="text-lg text-accent-light tracking-tight">"{review}"</p>
        </blockquote>
        <figcaption className="flex items-center mt-6 space-x-3 rtl:space-x-reverse">
          <User
            size="34"
            color="white"
            className="p-2 bg-blue-900/35 rounded-4xl"
          />
          <div className="flex items-center justify-between w-full ">
            <div className="flex flex-col items-start ">
              <cite className="pe-3 font-medium text-ink">{name}</cite>
              <span className="text-sm text-ink/50">{job}</span>
            </div>
            <div className="flex items-center justify-center space-x-1 ">
              {Array.from({ length: 5 }).map((_, index) => (
                <svg
                  key={index}
                  className="w-5 h-5 text-fg-yellow"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  fill={`${index < rating ? "yellow" : "gray"}`}
                  viewBox="0 0 24 24"
                >
                  <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                </svg>
              ))}
            </div>
          </div>
        </figcaption>
      </figure>
    </>
  );
}

export default ReviewCard;
