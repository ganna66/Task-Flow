// import { Check, Star } from "@gravity-ui/icons";
import { Check, Star } from "@gravity-ui/icons";
import { Button, Card } from "@heroui/react";
import PricingCard from "./PricingCard";
import PriceFeatures from "./PriceFeatures";
import Reveal from "../Reveal";

function Pricing() {
  const plans = [
    {
      id: 1,
      name: "Free",
      price: "$0",
      features: [
        "Up to 5 active projects",
        "Basic task management",
        "Personal task lists",
        "Basic progress tracking",
        "Community support",
      ],
      msg: "Get started",
    },
    {
      id: 2,
      name: "Standard",
      price: "$12",
      features: [
        "Unlimited projects",
        "Advanced task management",
        "Task priorities and deadlines",
        "Advanced analytics and reports",
        "Cloud synchronization",
      ],
      msg: "Choose Standard",
    },
  ];
  const pro = [
    "Everything in Pro",
    "Unlimited team members",
    "Task assignment and collaboration",
    "Shared project workspaces",
    "Team performance reports",
    "Priority support with 24h response",
  ];

  return (
    <section
      id="pricing"
      className="bg-bg-alt text-white px-4 py-12 md:section-spaces"
    >
      <Reveal>
        <div className="flex flex-col  justify-center items-center ">
          <h2 className="md:headline font-serif text-center mb-2 text-4xl font-bold">
            Simple Plans
          </h2>
          <span className="text-lg text-center md:text-xl text-gray-400 ">
            Choose the perfect plan for your needs.
          </span>
        </div>
      </Reveal>

      <Reveal>
        <div className="pt-20 grid grid-cols-1 w-full items-center justify-center lg:grid-cols-3 gap-5 ">
          {plans.map((plan) => {
            return <PricingCard plan={plan} key={plan.id} />;
          })}

          <Card className="relative w-full overflow-hidden border border-accent/20 bg-linear-to-br from-accent/12 via-surface to-surface-secondary shadow-lg shadow-accent/10 dark:border-accent/30 dark:from-accent/20 dark:via-surface dark:to-accent/8 dark:shadow-accent/5 hover:-translate-y-5 transition-all duration-600">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 size-40 rounded-full bg-accent/20 blur-3xl dark:bg-accent/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -left-8 size-28 rounded-full bg-accent/10 blur-2xl dark:bg-accent/20"
            />
            <Card.Header className="relative gap-3">
              <span className="w-fit rounded-full bg-brand/80 px-2.5 py-0.5 font-medium tracking-wide text-white ">
                Team Pro
              </span>
              <div className="flex items-start gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-gray-500/90">
                  <Star aria-hidden="true" className="size-7" />
                </div>
                <div className="flex flex-col gap-1">
                  <Card.Title className="font-bold flex flex-col text-3xl mb-1">
                    <span className="text-5xl font-bold tracking-tight">
                      $25
                      <span className="ms-2 font-medium text-lg">/month</span>
                    </span>
                  </Card.Title>
                  <Card.Description>
                    Unlock team workflows for tasks.
                  </Card.Description>
                </div>
              </div>
            </Card.Header>
            <Card.Content className="relative flex items-start justify-center">
              <ul className="flex flex-col gap-2">
                {pro.map((feature, i) => (
                  <li
                    key={feature[i]}
                    className="flex items-center gap-2 text-lg font-medium text-gray-900 "
                  >
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 text-blue-600"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </Card.Content>
            <Card.Footer className="relative flex-col gap-2 sm:flex-row">
              <Button className="w-full shadow-md shadow-accent/20">
                Choose Team Pro
              </Button>
            </Card.Footer>
          </Card>
        </div>
      </Reveal>
    </section>
  );
}

export default Pricing;
