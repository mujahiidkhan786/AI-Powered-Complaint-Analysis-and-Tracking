<<<<<<< HEAD
# Customer Complaint Registration System

Two-page Next.js app with Supabase database and optional attachment storage.

## Setup
1. Install Node.js 20+ and unzip the project.
2. In the project folder run `npm install`.
3. Create a Supabase project at https://supabase.com.
4. Open Supabase SQL Editor and run `supabase/schema.sql`.
5. In Supabase Storage create a bucket named `complaint-attachments`, set it **private**. Run the storage policies from `supabase/storage-policies.sql`.
6. Copy `.env.example` to `.env.local`. Set your Supabase project URL and anon/public key from Project Settings > API.
7. Run `npm run dev` and visit http://localhost:3000.

## Routes
- `/complaint/register`: registration form
- `/complaints`: registered complaints

## Security note
The app uses the Supabase anon key (safe to expose only when RLS is enabled), never the service-role key. The SQL policies provided are intentionally permissive for a prototype: anyone can submit and view complaints. For production, add authentication, restrict viewing, and use a backend/server-side authorization layer to protect personal complaint information. Storage bucket should be private; file access uses signed URLs.

AI summary, sentiment and priority are mock values for the frontend phase, not AI analysis.
=======
# AI-Powered-Complaint-Analysis-and-Tracking
>>>>>>> fa0e70c298fc3f7d5539f385a262cc3e486a918c
