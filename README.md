
# TestMeMan Dashboard

A responsive exam preparation dashboard frontend developed for TestMeMan.

## Overview

The dashboard provides a structured interface for students to explore their exam preparation, manage study sessions, and review performance insights.

## Features

- Responsive dashboard layout
- Light and dark theme support
- Exam selection and overview
- Exam countdown with support for unannounced dates
- Interactive daily study planner
- Study session progress tracking
- Target marks recommendations
- Subject-wise topic strength overview
- Speed analysis
- Marks loss analysis
- Responsive navigation sidebar
- Reusable React components

## Tech Stack

- React
- JavaScript
- Vite
- CSS3

## Project Structure

```text
src/
├── components/
│   ├── dashboard/
│   │   ├── ExamOverview.jsx
│   │   ├── ExamOverview.css
│   │   ├── StudyPlanner.jsx
│   │   ├── StudyPlanner.css
│   │   ├── TargetMarks.jsx
│   │   ├── TargetMarks.css
│   │   ├── TopicStrength.jsx
│   │   ├── TopicStrength.css
│   │   ├── SpeedAnalysis.jsx
│   │   ├── SpeedAnalysis.css
│   │   ├── MarksLoss.jsx
│   │   └── MarksLoss.css
│   ├── Dashboard.jsx
│   ├── Dashboard.css
│   ├── Header.jsx
│   ├── Header.css
│   ├── Sidebar.jsx
│   ├── Sidebar.css
│   ├── Footer.jsx
│   └── Footer.css
├── data/
│   └── dashboardData.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/asry16/exam.testmeman.git
```

Navigate to the project directory:

```bash
cd exam.testmeman
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Production Build

Run:

```bash
npm run build
```

## Data and Backend Integration

The current dashboard uses illustrative frontend data stored in `src/data/dashboardData.js`.

The frontend is structured so that the sample data can be replaced with API responses when backend integration is ready.

No live student performance or backend-connected analytics are claimed by this preview.

## Development Notes

- UI sections are separated into reusable components.
- Shared design tokens are maintained in `src/index.css`.
- Dashboard data is separated from presentation logic.
- Responsive styles are maintained alongside their respective components.
- Sample analytics are clearly identified as illustrative data.
