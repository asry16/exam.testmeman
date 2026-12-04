
import { targetMarkData } from "../../data/dashboardData";
import "./TargetMarks.css";

function TargetMarks() {
  const recommendations = targetMarkData.recommendations;

  return (
    <section className="target-marks" id="target">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">YOUR NEXT MILESTONE</span>
          <h2>Turn effort into marks.</h2>
          <p>Use your study time where it can make the most difference.</p>
        </div>
      </div>

      <div className="target-marks-card">
        <div className="target-summary">
          <div>
            <span className="target-label">SAMPLE MARKS GAP</span>
            <div className="target-gap">
              <strong>{targetMarkData.remainingMarks}</strong>
              <span>marks to target</span>
            </div>
          </div>

          <div className="target-hours">
            <strong>{targetMarkData.estimatedStudyHours}h</strong>
            <span>illustrative study estimate</span>
          </div>
        </div>

        <div className="target-divider" />

        <div className="target-recommendations">
          <div className="target-recommendations-heading">
            <h3>Topics to prioritize</h3>
            <span>Sample estimates</span>
          </div>

          {recommendations.map((item, index) => (
            <div className="target-topic" key={item.topic}>
              <div className="target-topic-info">
                <span className="target-topic-rank">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="target-topic-name">{item.topic}</span>
                <span className="target-topic-score">
                  +{item.marksPerHour} marks/hr
                </span>
              </div>

              <div className="target-topic-track">
                <span
                  style={{
                    width: `${(item.marksPerHour / recommendations[0].marksPerHour) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="target-disclaimer">
          These are illustrative values from the dashboard preview, not
          predictions of your actual exam score.
        </p>
      </div>
    </section>
  );
}

export default TargetMarks;
