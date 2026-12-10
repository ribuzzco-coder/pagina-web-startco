import { FlowIcon } from "@/components/smart-objects/flow-icon";
import type { ComponentProps } from "react";

import styles from "./journey-diagram.module.css";

type JourneyStep = {
  icon: ComponentProps<typeof FlowIcon>["name"];
  label: string;
};

export function JourneyDiagram({ label, steps }: { label: string; steps: readonly JourneyStep[] }) {
  return (
    <ol aria-label={label} className={styles.diagram}>
      {steps.map((step) => (
        <li key={step.label} className={styles.step}>
          <span className={styles.point}><FlowIcon name={step.icon} /></span>
          <span>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}
