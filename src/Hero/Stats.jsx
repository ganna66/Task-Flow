import React from "react";

function Stats() {
  return (
    <>
      <dl className="grid md:w-full text-center mb-3 text-muted  grid-cols-2 gap-8 p-4 mx-auto text-heading sm:grid-cols-3 xl:grid-cols-3 sm:p-8">
        <div className="flex flex-col ">
          <dt className="mb-2 text-4xl font-semibold font-mono tracking-tight text-heading">
            10K+
          </dt>
          <dd className="text-body">Active Users</dd>
        </div>
        <div className="flex flex-col">
          <dt className="mb-2 text-4xl font-semibold font-mono tracking-tight text-heading">
            50K+
          </dt>
          <dd className="text-body">Task Completed</dd>
        </div>
        <div className="flex flex-col grow">
          <dt className="mb-2 text-4xl font-semibold font-mono tracking-tight text-heading">
            99%
          </dt>
          <dd className="text-body">Satisfaction</dd>
        </div>
      </dl>
    </>
  );
}

export default Stats;
