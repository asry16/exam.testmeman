
import { useState } from "react";
import ExamOverview from "./ExamOverview";
import { dashboardConfig, examOptions } from "../../data/dashboardData";
import "./Dashboard.css";

function Dashboard() {
  const [selectedExam, setSelectedExam] = useState(
    () =>
      examOptions.find(
        (exam) => exam.name === dashboardConfig.defaultExam
      ) || examOptions[0]
  );

  function handleExamChange(examName) {
    const nextExam = examOptions.find((exam) => exam.name === examName);

    if (nextExam) {
      setSelectedExam(nextExam);
    }
  }

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="dashboard-page" id="top">
      <header className="dashboard-welcome">
        <p>{greeting},</p>
        <h1>{dashboardConfig.studentName}</h1>
        <span>
          {dashboardConfig.institution} · Class of{" "}
          {dashboardConfig.graduationYear}
        </span>
      </header>

      <ExamOverview
        exam={selectedExam}
        examOptions={examOptions}
        isDemo={dashboardConfig.isDemo}
        onExamChange={handleExamChange}
      />
    </div>
  );
}

export default Dashboard;
