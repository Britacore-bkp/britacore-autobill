export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Draft";
export type Invoice = {
  id: string; client: string; service: string; amount: number;
  dueDate: string; status: InvoiceStatus;
};

export const invoices: Invoice[] = [
  { id: "BR-2027-001", client: "Demo School", service: "Annual website hosting", amount: 14000, dueDate: "2027-01-01", status: "Pending" },
  { id: "BR-2027-002", client: "Northstar Supplies", service: "Website maintenance", amount: 5000, dueDate: "2027-01-05", status: "Paid" },
  { id: "BR-2027-003", client: "Acacia Learning", service: "Email hosting", amount: 8500, dueDate: "2027-01-08", status: "Overdue" },
  { id: "BR-2027-004", client: "Kifaru Digital", service: "Automation support", amount: 12000, dueDate: "2027-01-12", status: "Draft" },
];

export const clients = [
  { name: "Demo School", email: "accounts@demoschool.example", service: "Annual website hosting", amount: 14000, cycle: "Yearly", status: "Active" },
  { name: "Northstar Supplies", email: "finance@northstar.example", service: "Website maintenance", amount: 5000, cycle: "Monthly", status: "Active" },
  { name: "Acacia Learning", email: "admin@acacia.example", service: "Email hosting", amount: 8500, cycle: "Yearly", status: "Active" },
];
