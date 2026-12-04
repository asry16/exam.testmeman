
import { speedData } from "../../data/dashboardData";
import "./SpeedAnalysis.css";

function SpeedAnalysis() {
  return (
    <section className="speed-analysis" id="speed">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">MAKE EVERY MINUTE COUNT</span>
          <h2>Understand your pace.</h2>
          <p>See where you can improve your question-solving speed.</p>
        </div>
      </div>

      <div className="speed-analysis-card">
        <div className="speed-analysis-header">
          <div>
            <span className="speed-analysis-label">SAMPLE PERFORMANCE REVIEW</span>
            <h3>Your practice breakdown</h3>
          </div>
          <span className="speed-analysis-date">{speedData.bestRunDate}</span>
        </div>

        <div className="speed-analysis-stats">
          <div className="speed-analysis-stat">
            <strong>{speedData.questionCount}</strong>
            <span>Questions attempted</span>
          </div>
          <div className="speed-analysis-stat">
            <strong>{speedData.lostTime}</strong>
            <span>Time lost</span>
          </div>
          <div className="speed-analysis-stat">
            <strong>{speedData.slowdownQuestions}</strong>
            <span>Slowdown questions</span>
          </div>
        </div>

        <div className="speed-analysis-insight">
          <span className="speed-analysis-insight-icon" aria-hidden="true">↗</span>
          <div>
            <strong>Focus area: {speedData.topic}</strong>
            <p>
              Review the questions where you spent more time than expected.
              Practise similar questions to build a steadier pace.
            </p>
          </div>
        </div>

        <p className="speed-analysis-disclaimer">
          Illustrative performance data from the dashboard preview.
        </p>
      </div>
    </section>
  );
}

export default SpeedAnalysis;
