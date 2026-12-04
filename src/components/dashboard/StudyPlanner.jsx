
import { useState } from "react";
import { studyPlans } from "../../data/dashboardData";
import "./StudyPlanner.css";

const sessionOptions = [15, 30, 60];

function StudyPlanner() {
  const [selectedDuration, setSelectedDuration] = useState(30);
  const [completedTasks, setCompletedTasks] = useState([]);

  const tasks = studyPlans[selectedDuration];

  function toggleTask(index) {
    setCompletedTasks((current) =>
      current.includes(index)
        ? current.filter((taskIndex) => taskIndex !== index)
        : [...current, index]
    );
  }

  function changeDuration(duration) {
    setSelectedDuration(duration);
    setCompletedTasks([]);
  }

  const completedCount = completedTasks.length;
  const progress = (completedCount / tasks.length) * 100;

  return (
    <section className="study-planner" id="start">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">YOUR DAILY ROUTINE</span>
          <h2>Make today count.</h2>
          <p>A little focused practice goes a long way.</p>
        </div>

        <span className="planner-date">TODAY'S PLAN</span>
      </div>

      <div className="planner-card">
        <div className="planner-top">
          <div>
            <span className="planner-label">CHOOSE YOUR SESSION</span>
            <div className="planner-duration-options">
              {sessionOptions.map((duration) => (
                <button
                  key={duration}
                  type="button"
                  className={
                    selectedDuration === duration ? "selected" : ""
                  }
                  aria-pressed={selectedDuration === duration}
                  onClick={() => changeDuration(duration)}
                >
                  {duration} min
                </button>
              ))}
            </div>
          </div>

          <div className="planner-total-time">
            <strong>{selectedDuration}</strong>
            <span>minutes</span>
          </div>
        </div>

        <div className="planner-progress">
          <div className="planner-progress-label">
            <span>Session progress</span>
            <span>
              {completedCount}/{tasks.length} completed
            </span>
          </div>
          <div
            className="planner-progress-track"
            role="progressbar"
            aria-label="Study session progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="planner-tasks">
          {tasks.map((task, index) => {
            const isCompleted = completedTasks.includes(index);

            return (
              <label
                className={`planner-task ${isCompleted ? "completed" : ""}`}
                key={`${selectedDuration}-${task.title}`}
              >
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => toggleTask(index)}
                />

                <span className="planner-task-check" aria-hidden="true">
                  {isCompleted ? "✓" : ""}
                </span>

                <span className="planner-task-title">{task.title}</span>

                <span className="planner-task-duration">
                  {task.minutes} min
                </span>
              </label>
            );
          })}
        </div>

        {completedCount === tasks.length && (
          <p className="planner-completion-message" role="status">
            Nice work! You've completed this study session.
          </p>
        )}
      </div>
    </section>
  );
}

export default StudyPlanner;
