-- VetCare Pro Database Schema
-- Run this SQL in your Supabase SQL Editor to set up the database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Clients table
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  email text,
  phone text,
  address text,
  created_at timestamp with time zone default now()
);

-- Pets table
create table if not exists pets (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade not null,
  name text not null,
  species text,
  breed text,
  age integer,
  notes text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table clients enable row level security;
alter table pets enable row level security;

-- Clients policies
create policy "Users can view their own clients"
  on clients for select
  using (auth.uid() = user_id);

create policy "Users can create their own clients"
  on clients for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own clients"
  on clients for update
  using (auth.uid() = user_id);

create policy "Users can delete their own clients"
  on clients for delete
  using (auth.uid() = user_id);

-- Pets policies (access through client ownership)
create policy "Users can view pets of their clients"
  on pets for select
  using (
    client_id in (
      select id from clients where user_id = auth.uid()
    )
  );

create policy "Users can create pets for their clients"
  on pets for insert
  with check (
    client_id in (
      select id from clients where user_id = auth.uid()
    )
  );

create policy "Users can update pets of their clients"
  on pets for update
  using (
    client_id in (
      select id from clients where user_id = auth.uid()
    )
  );

create policy "Users can delete pets of their clients"
  on pets for delete
  using (
    client_id in (
      select id from clients where user_id = auth.uid()
    )
  );

-- Create indexes for better performance
create index if not exists clients_user_id_idx on clients(user_id);
create index if not exists pets_client_id_idx on pets(client_id);

