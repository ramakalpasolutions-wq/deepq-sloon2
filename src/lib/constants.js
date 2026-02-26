export const QUEUE_TYPES = {
  VIRTUAL:     { label: "VIRTUAL",     color: "#3B82F6", bg: "bg-blue-100",   text: "text-blue-700"   },
  WALKIN:      { label: "WALK-IN",     color: "#F59E0B", bg: "bg-amber-100",  text: "text-amber-700"  },
  APPOINTMENT: { label: "APPOINTMENT", color: "#8B5CF6", bg: "bg-violet-100", text: "text-violet-700" },
};

export const STAFF_STATUS = {
  AVAILABLE: { label: "Available",        color: "#10B981", dot: "bg-emerald-400" },
  SERVING:   { label: "Serving customer", color: "#F59E0B", dot: "bg-amber-400"   },
  BREAK:     { label: "On break",         color: "#6B7280", dot: "bg-gray-400"    },
};

export const INITIAL_QUEUE = [
  { id: "q1", name: "Amit Kumar",   type: "VIRTUAL",     service: "Haircut",    joined: "2:15 PM", wait: "12 min", assignedTo: null },
  { id: "q2", name: "Rahul Sharma", type: "WALKIN",      service: "Hair Color", joined: "2:20 PM", wait: "18 min", assignedTo: null },
  { id: "q3", name: "Priya Mehta",  type: "APPOINTMENT", service: "Facial",     joined: "2:30 PM", wait: "2 min",  assignedTo: null, scheduledAt: "2:30 PM" },
  { id: "q4", name: "Neha Singh",   type: "VIRTUAL",     service: "Manicure",   joined: "2:10 PM", wait: "22 min", assignedTo: null },
  { id: "q5", name: "Suresh Rao",   type: "WALKIN",      service: "Shave",      joined: "2:25 PM", wait: "8 min",  assignedTo: null },
  { id: "q6", name: "Kavya Nair",   type: "APPOINTMENT", service: "Spa",        joined: "2:35 PM", wait: "5 min",  assignedTo: null, scheduledAt: "2:45 PM" },
  { id: "q7", name: "Deepak Verma", type: "WALKIN",      service: "Haircut",    joined: "2:05 PM", wait: "0 min",  assignedTo: "s2", startedAt: "2:05 PM" },
];

export const INITIAL_STAFF = [
  { id: "s1", name: "Priya Patel", status: "AVAILABLE", avatar: "P", avatarColor: "#06B6D4", skills: ["Haircut","Facial","Spa"],       serving: null },
  { id: "s2", name: "Ravi Kumar",  status: "SERVING",   avatar: "R", avatarColor: "#EF4444", skills: ["Haircut","Shave","Hair Color"], serving: "q7"  },
  { id: "s3", name: "Anita Roy",   status: "AVAILABLE", avatar: "A", avatarColor: "#8B5CF6", skills: ["Manicure","Facial","Spa"],      serving: null },
];
