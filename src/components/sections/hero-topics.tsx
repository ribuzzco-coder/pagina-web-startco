"use client";

import { type ComponentProps, useId, useState } from "react";
import Link from "next/link";

import { FlowIcon } from "@/components/smart-objects/flow-icon";

import styles from "./hero-topics.module.css";

type HeroTopic = {
  label: string;
  icon: ComponentProps<typeof FlowIcon>["name"];
  title: string;
  detail: string;
  href: string;
  action: string;
};

export function HeroTopics({ label, topics }: { label: string; topics: readonly [HeroTopic, ...HeroTopic[]] }) {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const topic = topics[active];

  return (
    <section className={styles.visual} aria-label={label}>
      <div className={styles.controls} role="group" aria-label={label}>
        {topics.map((item, index) => (
          <button type="button" key={item.label} aria-controls={panelId} aria-pressed={active === index} onClick={() => setActive(index)}>
            <FlowIcon name={item.icon} />
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.stage} id={panelId}>
        <div className={styles.copy} aria-live="polite" aria-atomic="true">
          <div key={topic.label} className={styles.topic}>
            <h2>{topic.title}</h2>
            <p>{topic.detail}</p>
          </div>
        </div>
        <Link href={topic.href} className={styles.next}>{topic.action} <span aria-hidden="true">↘</span></Link>
      </div>
    </section>
  );
}
