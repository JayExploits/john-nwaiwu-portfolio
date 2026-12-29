/*
  Portfolio content lives here. Edit this file in GitHub to update the site.
  Add a project/post/initiative by copying one object in the matching array.
  Use only accurate, approved information. Do not publish confidential material.
*/
window.PORTFOLIO_CONTENT = {
  projectCategories: ["Data Quality", "Power BI & Reporting", "SQL & Data Engineering", "Process Improvement", "Automation", "Artificial Intelligence", "Innovation"],
  projects: [],
  initiatives: [],
  posts: [],
  milestones: [],
  skills: [
    { category: "DATA & ANALYTICS", items: ["Data Quality Management", "SQL", "Power BI", "DAX", "Data Modelling", "Jira Analytics"] },
    { category: "ENGINEERING & EMERGING TECH", items: ["Python", "Data Engineering", "Automation", "Generative AI"] },
    { category: "HOW I WORK", items: ["Problem Solving", "Stakeholder Engagement"] }
  ]
};

/* Project template:
{
  title: "Project title",
  category: "Data Quality", // choose from projectCategories
  summary: "A short, public-safe overview.",
  problem: "The business problem or opportunity.",
  contribution: "Your role and specific contributions.",
  approach: "How you approached the work.",
  tools: ["SQL", "Power BI"],
  outcome: "Verified, approved outcome; omit metrics unless confirmed.",
  status: "Completed",
  date: "2026",
  lessons: "A lesson learned.",
  featured: false
}

Initiative template: { title, area, summary, status, stage } — stage is 0–100.
Post template: { title, category, date: "YYYY-MM-DD", summary, body }
Milestone template: { date, title, description, type: "Learning" }
*/
