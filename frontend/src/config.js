export default {
  name: "ServiceDesk Pro",
  tagline: "Report an issue, track it, see it resolved.",
  font: "'Public Sans'",
  theme: { bg: "#f1f5f4", ink: "#15211f", accent: "#0e6a62", accent2: "#f0b429", line: "#d3dddb",
           status: ["#d9822b", "#2f6fb3", "#2a8a5b", "#8a9794"] },
  resources: [{
    key: "tickets", label: "Tickets", addLabel: "Open ticket", empty: "No tickets yet. Open one above.",
    statuses: ["open", "in_progress", "resolved", "closed"],
    cols: ["title", "priority", "status", "assignee_id", "created_at"],
    fields: [
      { name: "title", label: "Summary" },
      { name: "priority", label: "Priority", options: ["low", "medium", "high", "critical"] },
      { name: "assignee_id", label: "Technician", ref: "users" },
      { name: "description", label: "Details", type: "textarea" },
    ],
  }],
};
