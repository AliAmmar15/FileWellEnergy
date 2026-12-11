-- Adds the City and Service fields captured by the free check and contact forms.
-- Nullable text columns: existing rows keep NULL and nothing else changes.
-- Safe to run more than once.
--
-- AGENTS.md: Lovable manages the database schema (drizzle/ and supabase/migrations/),
-- so apply this through Lovable (paste it into a Lovable chat) or the Supabase SQL editor.
-- The app keeps saving forms without these columns until this is applied.

ALTER TABLE public.compliance_checks ADD COLUMN IF NOT EXISTS city text;
ALTER TABLE public.compliance_checks ADD COLUMN IF NOT EXISTS service text;

ALTER TABLE public.contact_messages ADD COLUMN IF NOT EXISTS city text;
ALTER TABLE public.contact_messages ADD COLUMN IF NOT EXISTS service text;
