import {
  ArrowRight,
  Clock,
  Code2,
  Scale,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="sec" id="compare">
      <div className="wrap">
        <div className="sec-head">
          <div className="reveal">
            <span className="eyebrow">
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              Typical Agencies vs. GM IT Solution
            </span>
            <h2>
              Why teams switch to{" "}
              <span className="serif grad-text">GM IT Solution</span>
            </h2>
          </div>
          <p className="reveal d-1">
            Skip the agency guesswork, junior handoffs, and missed deadlines.
            Work with senior engineers who ship on schedule.
          </p>
        </div>

        <div className="cover reveal">
          <div className="cover__head">
            <h3>Project delivery cadence, week by week</h3>
            <div className="cover__legend" aria-hidden="true">
              <span>
                <i className="is-on" />
                Active shipping
              </span>
              <span>
                <i className="is-miss" />
                Agency bottleneck
              </span>
            </div>
          </div>

          <div className="cover__row">
            <span className="cover__who">
              <span className="person__av av-d" aria-hidden="true">
                TA
              </span>
              Typical agency
            </span>
            <div className="cover__bar">
              <span className="cover__seg cover__seg--am" />
              <span className="cover__seg cover__seg--pm" />
              <span className="cover__miss cover__miss--1" />
              <span className="cover__miss cover__miss--2" />
              <span className="cover__miss cover__miss--3" />
              <span className="cover__miss cover__miss--4" />
            </div>
            <b className="cover__total">Delayed</b>
          </div>

          <div className="cover__row cover__row--ai">
            <span className="cover__who">
              <span className="cover__ai" aria-hidden="true">
                <Sparkles className="w-4 h-4" />
              </span>
              GM IT Solution
            </span>
            <div className="cover__bar">
              <span className="cover__seg cover__seg--all">
                <span>Weekly demos · Zero radio silence</span>
              </span>
            </div>
            <b className="cover__total">On time</b>
          </div>

          <div className="cover__axis" aria-hidden="true">
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 4</span>
            <span>Week 6</span>
            <span>Launch</span>
          </div>
        </div>

        <div className="duel">
          <article className="duel__item reveal">
            <span className="duel__label">
              <Clock className="w-4 h-4" aria-hidden="true" />
              Response time
            </span>
            <div className="duel__vals">
              <s>2–5 days</s>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <b>&lt;2 hrs</b>
            </div>
            <p>Direct Slack &amp; WhatsApp access to the engineers building your product.</p>
          </article>

          <article className="duel__item reveal d-1">
            <span className="duel__label">
              <Zap className="w-4 h-4" aria-hidden="true" />
              MVP launch
            </span>
            <div className="duel__vals">
              <s>6 mos</s>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <b>4–6 wks</b>
            </div>
            <p>Focused weekly sprints that put real software in users&apos; hands fast.</p>
          </article>

          <article className="duel__item reveal d-2">
            <span className="duel__label">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              Codebase
            </span>
            <div className="duel__vals">
              <s>Templates</s>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <b>Custom</b>
            </div>
            <p>Clean TypeScript, Next.js, and scalable APIs you fully own.</p>
          </article>

          <article className="duel__item duel__item--dark reveal d-3">
            <span className="duel__label">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Missed deadlines
            </span>
            <div className="duel__vals">
              <s>Often</s>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <b>0</b>
            </div>
            <p>100+ projects delivered across 50+ businesses with 99.9% reliability.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
