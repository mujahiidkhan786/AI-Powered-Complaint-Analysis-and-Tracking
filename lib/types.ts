export type Complaint = {
 id:string; customer_name:string; customer_email:string; subject:string; description:string;
 product:string; attachment_path:string|null; priority:string|null; sentiment:string|null;
 ai_summary:string|null; status:string; created_at:string;
};
