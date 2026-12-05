import { Fragment } from "react";
import { CATALOGUE, VENUES } from "../../site";

const delay = (d: number) => d.toFixed(2);

/**
 * The catalogue's size, counting up, next to the venue list set like a
 * flyer's lineup: names skew up into place, lime slashes swing in between.
 */
export default function OnTheMap() {
  return (
    <section className="venues" aria-labelledby="on-the-map">
      <i className="rule-x" data-reveal="rule" />
      <div className="venues-in">
        <div className="venues-stats">
          <h2 className="kicker" id="on-the-map" data-reveal="up">
            On the map
          </h2>
          <dl>
            {CATALOGUE.map((item, index) => (
              <div key={item.label} data-reveal="up" data-delay={delay(0.03 * (index + 1))}>
                <dt>{item.label}</dt>
                <dd className="display" data-count={parseInt(item.value, 10)}>
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="venues-list display">
          {VENUES.map((venue, index) => (
            <Fragment key={venue}>
              <span
                className={`venue${index % 2 ? " is-dim" : ""}`}
                data-reveal="venue"
                data-delay={delay(index * 0.03)}
              >
                {venue}
              </span>
              {index < VENUES.length - 1 && (
                <>
                  <i aria-hidden data-reveal="slash" data-delay={delay(index * 0.03 + 0.02)}>
                    /
                  </i>
                  <span className="sr-only">, </span>
                  <wbr />
                </>
              )}
            </Fragment>
          ))}
        </p>
      </div>
      <i className="rule-x rule-bottom" data-reveal="rule" data-delay="0.1" />
    </section>
  );
}
