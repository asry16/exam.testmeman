
import ExamOverview from "./Dashboard/ExamOverview";
import StudyPlanner from "./Dashboard/StudyPlanner";
import TargetMarks from "./Dashboard/TargetMarks";
import TopicStrength from "./Dashboard/TopicStrength";
import SpeedAnalysis from "./Dashboard/SpeedAnalysis";
import MarksLoss from "./Dashboard/MarksLoss";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-content">
      <ExamOverview />

      <div className="dashboard-section-grid">
        <div className="dashboard-primary-column">
          <StudyPlanner />
          <TopicStrength />
        </div>

        <div className="dashboard-secondary-column">
          <TargetMarks />
          <SpeedAnalysis />
          <MarksLoss />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
