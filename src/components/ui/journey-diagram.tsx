import { FlowIcon } from "@/components/smart-objects/flow-icon";
import type { ComponentProps } from "react";

import styles from "./journey-diagram.module.css";

type JourneyStep = {
  icon: ComponentProps<typeof FlowIcon>["name"];
  label: string;
};

export function JourneyDiagram({ label, steps, activeStep }: { label: string; steps: readonly JourneyStep[]; activeStep?: number }) {
  return (
    <ol aria-label={label} className={styles.diagram}>
      {steps.map((step, index) => (
        <li key={step.label} className={styles.step} aria-current={activeStep === index ? "step" : undefined} data-static={activeStep === undefined || undefined}>
          <span className={styles.point}><FlowIcon name={step.icon} /></span>
          <span>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}
