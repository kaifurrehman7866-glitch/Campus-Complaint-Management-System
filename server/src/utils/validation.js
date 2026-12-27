export const complaintCategories = ['Classroom','Laboratory','Furniture','Electricity','Internet Connectivity','Washroom','Other'];
export const complaintStatuses = ['Pending','In Progress','Resolved','Rejected'];

export function validateEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
