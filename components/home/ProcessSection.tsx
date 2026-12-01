import {
  CheckCircle2,
  Compass,
  FileText,
  PenTool,
  Rocket,
  Search,
  Settings,
} from "lucide-react";

export default function ProcessSection() {
  return (
    <section className="sec sec--surface" id="approach">
      <div className="wrap">
        <div className="sec-head">
          <div className="reveal">
            <span className="eyebrow">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Our Approach
            </span>
            <h2>
              A proven path from{" "}
              <span className="serif grad-text">idea to impact</span>
            </h2>
          </div>
          <p className="reveal d-1">
            Four focused phases, each with clear deliverables and milestone
            checkpoints.
          </p>
        </div>

        <ol className="track reveal">
          <li className="track__phase">
            <span className="track__dot" aria-hidden="true" />
            <span className="track__week">Week 1–2</span>
            <span className="track__num" aria-hidden="true">
              01
            </span>
            <h3>
              <Search className="w-4 h-4" aria-hidden="true" />
              Assess
            </h3>
            <p>Understand your business goals, users, and technical needs.</p>
            <ul className="track__out">
              <li>
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Scope &amp; audit
              </li>
              <li>
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Tech spec
              </li>
            </ul>
            <span className="track__roi">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Milestone checkpoint
            </span>
          </li>

          <li className="track__phase">
            <span className="track__dot" aria-hidden="true" />
            <span className="track__week">Week 2–3</span>
            <span className="track__num" aria-hidden="true">
              02
            </span>
            <h3>
              <PenTool className="w-4 h-4" aria-hidden="true" />
              Design
            </h3>
            <p>Craft clean UI/UX prototypes and system architecture.</p>
            <ul className="track__out">
              <li>
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Figma prototype
              </li>
              <li>
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Design system
              </li>
            </ul>
            <span className="track__roi">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Milestone checkpoint
            </span>
          </li>

          <li className="track__phase">
            <span className="track__dot" aria-hidden="true" />
            <span className="track__week">Week 4–8</span>
            <span className="track__num" aria-hidden="true">
              03
            </span>
            <h3>
              <Settings className="w-4 h-4" aria-hidden="true" />
              Build
            </h3>
            <p>Ship clean production code in transparent weekly sprints.</p>
            <ul className="track__out">
              <li>
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Weekly demos
              </li>
              <li>
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Automated QA
              </li>
            </ul>
            <span className="track__roi">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Milestone checkpoint
            </span>
          </li>

          <li className="track__phase track__phase--last">
            <span className="track__dot" aria-hidden="true" />
            <span className="track__week">Ongoing</span>
            <span className="track__num" aria-hidden="true">
              04
            </span>
            <h3>
              <Rocket className="w-4 h-4" aria-hidden="true" />
              Scale
            </h3>
            <p>Launch smoothly, monitor performance, and iterate fast.</p>
            <div className="track__result">
              <b>100+</b>
              <span>projects launched &amp; actively supported</span>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
