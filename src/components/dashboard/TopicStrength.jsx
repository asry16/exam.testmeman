
import { useState } from "react";
import { topicGroups } from "../../data/dashboardData";
import "./TopicStrength.css";

function TopicStrength() {
  const [expandedSubject, setExpandedSubject] = useState(null);

  function toggleSubject(subject) {
    setExpandedSubject((current) =>
      current === subject ? null : subject
    );
  }

  return (
    <section className="topic-strength" id="topics">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">KNOW YOUR PREPARATION</span>
          <h2>Build on your strengths.</h2>
          <p>Explore your subject-wise preparation and focus areas.</p>
        </div>
      </div>

      <div className="topic-strength-grid">
        {topicGroups.map((group) => {
          const percentage = Math.round(group.strength * 100);
          const isExpanded = expandedSubject === group.subject;

          return (
            <article className="topic-strength-card" key={group.subject}>
              <button
                className="topic-strength-toggle"
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleSubject(group.subject)}
              >
                <div className="topic-strength-card-heading">
                  <h3>{group.subject}</h3>
                  <span className="topic-strength-percentage">
                    {percentage}%
                  </span>
                </div>

                <div
                  className="topic-strength-track"
                  role="progressbar"
                  aria-label={`${group.subject} sample strength`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentage}
                >
                  <span style={{ width: `${percentage}%` }} />
                </div>

                <span className="topic-strength-expand">
                  {isExpanded ? "Hide topics" : "Explore topics"}
                  <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                </span>
              </button>

              {isExpanded && (
                <div className="topic-strength-topics">
                  {group.topics.map((topic) => (
                    <span className="topic-strength-chip" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <p className="topic-strength-disclaimer">
        Illustrative topic-strength values from the dashboard preview.
        Actual performance data can be connected when the backend is ready.
      </p>
    </section>
  );
}

export default TopicStrength;
