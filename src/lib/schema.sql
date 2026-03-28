-- PostgreSQL Schema for MIX AGENCI

-- Enum for Client Status
CREATE TYPE client_status AS ENUM ('active', 'paused', 'archived');
CREATE TYPE client_currency AS ENUM ('MAD', 'USD', 'EUR');

-- Agencies Table
CREATE TABLE agencies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    tagline VARCHAR(255),
    logo_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Clients Table
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agency_id UUID NOT NULL REFERENCES agencies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    niche VARCHAR(255),
    location VARCHAR(255),
    logo_url TEXT,
    website TEXT,
    contract_start DATE,
    contract_end DATE,
    retainer_amount DECIMAL(10, 2),
    currency client_currency DEFAULT 'MAD',
    status client_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS Policies

-- Agencies Policies
ALTER TABLE agencies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own agencies" 
    ON agencies FOR SELECT 
    USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert their own agencies" 
    ON agencies FOR INSERT 
    WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own agencies" 
    ON agencies FOR UPDATE 
    USING (auth.uid() = owner_id);

-- Clients Policies
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view clients of their agencies" 
    ON clients FOR SELECT 
    USING (EXISTS (
        SELECT 1 FROM agencies 
        WHERE agencies.id = clients.agency_id 
        AND agencies.owner_id = auth.uid()
    ));

CREATE POLICY "Users can insert clients into their agencies" 
    ON clients FOR INSERT 
    WITH CHECK (EXISTS (
        SELECT 1 FROM agencies 
        WHERE agencies.id = clients.agency_id 
        AND agencies.owner_id = auth.uid()
    ));

CREATE POLICY "Users can update clients of their agencies" 
    ON clients FOR UPDATE 
    USING (EXISTS (
        SELECT 1 FROM agencies 
        WHERE agencies.id = clients.agency_id 
        AND agencies.owner_id = auth.uid()
    ));

CREATE POLICY "Users can delete clients of their agencies" 
    ON clients FOR DELETE 
    USING (EXISTS (
        SELECT 1 FROM agencies 
        WHERE agencies.id = clients.agency_id 
        AND agencies.owner_id = auth.uid()
    ));
