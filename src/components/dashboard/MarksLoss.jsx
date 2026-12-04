
import { marksLossData } from "../../data/dashboardData";
import "./MarksLoss.css";

function MarksLoss() {
  const reasons = marksLossData.reasons;

  return (
    <section className="marks-loss" id="marks-loss">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">LEARN FROM EVERY TEST</span>
          <h2>Find where marks slip away.</h2>
          <p>Understand common mistakes and make your next attempt better.</p>
        </div>
      </div>

      <div className="marks-loss-card">
        <div className="marks-loss-summary">
          <div>
            <span className="marks-loss-label">SAMPLE MARKS LOST</span>
            <div className="marks-loss-total">
              <strong>{marksLossData.totalMarks}</strong>
              <span>marks</span>
            </div>
          </div>

          <div className="marks-loss-tests">
            <strong>{marksLossData.testCount}</strong>
            <span>tests reviewed</span>
          </div>
        </div>

        <div className="marks-loss-divider" />

        <div className="marks-loss-reasons">
          {reasons.map((reason) => {
            const percentage =
              (reason.marks / marksLossData.totalMarks) * 100;

            return (
              <article className="marks-loss-reason" key={reason.label}>
                <div className="marks-loss-reason-heading">
                  <strong>{reason.label}</strong>
                  <span>{reason.marks} marks</span>
                </div>

                <div
                  className="marks-loss-track"
                  role="progressbar"
                  aria-label={`${reason.label}: ${reason.marks} marks`}
                  aria-valuemin={0}
                  aria-valuemax={marksLossData.totalMarks}
                  aria-valuenow={reason.marks}
                >
                  <span style={{ width: `${percentage}%` }} />
                </div>

                <p>{reason.advice}</p>
              </article>
            );
          })}
        </div>

        <p className="marks-loss-disclaimer">
          Illustrative analysis from the dashboard preview. Actual test
          analytics will be connected through the backend.
        </p>
      </div>
    </section>
  );
}

export default MarksLoss;
