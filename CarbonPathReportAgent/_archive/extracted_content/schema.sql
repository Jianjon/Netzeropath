-- Enable UUID extension
create extension if not exists "uuid-ossp";
-- 1. Projects Table
create table if not exists public.projects (
    id uuid default uuid_generate_v4() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    name text not null,
    industry text,
    description text,
    metadata jsonb default '{}'::jsonb,
    user_id uuid references auth.users(id) -- Optional: link to auth user
);
-- 2. TCFD Data Table
create table if not exists public.tcfd_data (
    id uuid default uuid_generate_v4() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    project_id uuid references public.projects(id) on delete cascade not null,
    data jsonb not null,
    -- Stores the full TCFD export JSON
    version integer default 1
);
-- 3. IFRS S2 Data Table
create table if not exists public.ifrs_data (
    id uuid default uuid_generate_v4() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    project_id uuid references public.projects(id) on delete cascade not null,
    -- Structured data columns
    current_step integer default 1,
    selected_risks jsonb default '[]'::jsonb,
    asset_financial_data jsonb default '{}'::jsonb,
    financial_impacts jsonb default '{}'::jsonb,
    strategy_costs jsonb default '{}'::jsonb,
    net_impacts jsonb default '[]'::jsonb,
    value_chain_analysis jsonb,
    report_data jsonb
);
-- Enable Row Level Security (RLS)
alter table public.projects enable row level security;
alter table public.tcfd_data enable row level security;
alter table public.ifrs_data enable row level security;
-- Policies (For development, we might start with public access if no auth yet, 
-- but here is a basic authenticated policy template)
-- Projects: Users can only see their own projects
create policy "Users can view own projects" on public.projects for
select using (auth.uid() = user_id);
create policy "Users can insert own projects" on public.projects for
insert with check (auth.uid() = user_id);
create policy "Users can update own projects" on public.projects for
update using (auth.uid() = user_id);
-- TCFD Data: Inherit access from project
create policy "Users can view project tcfd data" on public.tcfd_data for
select using (
        exists (
            select 1
            from public.projects
            where id = tcfd_data.project_id
                and user_id = auth.uid()
        )
    );
create policy "Users can insert project tcfd data" on public.tcfd_data for
insert with check (
        exists (
            select 1
            from public.projects
            where id = tcfd_data.project_id
                and user_id = auth.uid()
        )
    );
-- IFRS Data: Inherit access from project
create policy "Users can view project ifrs data" on public.ifrs_data for
select using (
        exists (
            select 1
            from public.projects
            where id = ifrs_data.project_id
                and user_id = auth.uid()
        )
    );
create policy "Users can insert project ifrs data" on public.ifrs_data for
insert with check (
        exists (
            select 1
            from public.projects
            where id = ifrs_data.project_id
                and user_id = auth.uid()
        )
    );
create policy "Users can update project ifrs data" on public.ifrs_data for
update using (
        exists (
            select 1
            from public.projects
            where id = ifrs_data.project_id
                and user_id = auth.uid()
        )
    );