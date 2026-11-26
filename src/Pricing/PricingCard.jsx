import React from "react";
import PriceFeatures from "./PriceFeatures";
import { Button, Card } from "@heroui/react";

function PricingCard({ plan }) {
  return (
    <>
      <div className="w-full bg-card text-ink rounded-3xl  p-6 bg-neutral-primary-soft border border-line rounded-base shadow-xs hover:-translate-y-5 transition-all duration-600">
        <h5 className="mb-4 text-xl font-medium text-body">{plan.name} plan</h5>
        <div className="flex items-baseline text-heading">
          <span className="text-5xl font-bold tracking-tight">
            {plan.price}
          </span>
          <span className="ms-2 font-medium text-body">/month</span>
        </div>
        <ul role="list" className="space-y-4 my-6">
          {plan.features.map((data, i) => {
            return <PriceFeatures planFeature={data} key={i} />;
          })}
        </ul>
        <Button className="w-full shadow-md shadow-accent/20">
          {plan.msg}
        </Button>
      </div>
    </>
  );
}

export default PricingCard;
