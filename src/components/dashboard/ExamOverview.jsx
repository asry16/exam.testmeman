
import { useState } from "react";
import { dashboardConfig, examOptions } from "../../data/dashboardData";
import "./ExamOverview.css";

function getCountdown(dateString) {
  if (!dateString) return null;

  const today = new Date();
  const examDate = new Date(`${dateString}T00:00:00`);
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const difference = examDate.getTime() - todayDate.getTime();

  if (difference < 0) return null;

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
}

function ExamOverview() {
  const [selectedExam, setSelectedExam] = useState(dashboardConfig.defaultExam);

  const exam = examOptions.find((item) => item.name === selectedExam);
  const countdown = getCountdown(exam?.examDate);

  return (
    <section className="exam-overview" id="exam">
      <div className="exam-overview-content">
        <div className="exam-overview-eyebrow">
          <span className="exam-status-dot" />
          YOUR EXAM OVERVIEW
        </div>

        <div className="exam-overview-heading">
          <div>
            <h1>Ready to make progress, {dashboardConfig.studentName}?</h1>
            <p>Every focused session brings you closer to your goal.</p>
          </div>

          <label className="exam-selector">
            <span className="sr-only">Select your exam</span>
            <select
              value={selectedExam}
              onChange={(event) => setSelectedExam(event.target.value)}
            >
              {examOptions.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="exam-overview-bottom">
          <div className="exam-details">
            <span className="exam-details-label">CURRENTLY PREPARING FOR</span>
            <h2>{exam?.name ?? selectedExam}</h2>
            <p>{exam?.description ?? "Your selected examination"}</p>
          </div>

          <div className="exam-countdown">
            <span className="exam-details-label">EXAM COUNTDOWN</span>
            {countdown !== null ? (
              <>
                <strong>{countdown}</strong>
                <span>days remaining</span>
              </>
            ) : (
              <strong className="exam-date-pending">
                Date to be announced
              </strong>
            )}
          </div>
        </div>
      </div>

      <div className="exam-overview-decoration" aria-hidden="true">
        <span>01</span>
        <span>FOCUS</span>
      </div>
    </section>
  );
}

export default ExamOverview;
