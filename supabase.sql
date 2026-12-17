-- Salons de couple (liés par un code court)
create table rooms (
  id uuid default gen_random_uuid() primary key,
  code text unique not null,
  created_at timestamp with time zone default now()
);

-- Cartes (par défaut ou perso liées à une room)
create table cards (
  id uuid default gen_random_uuid() primary key,
  room_id uuid references rooms(id) on delete cascade, -- null = carte par défaut
  category text not null,
  content text not null,
  created_at timestamp with time zone default now()
);

-- Votes privés
create table votes (
  id uuid default gen_random_uuid() primary key,
  room_id uuid references rooms(id) on delete cascade not null,
  card_id uuid references cards(id) on delete cascade not null,
  player_id text not null, -- ex: 'A' ou 'B'
  choice text check (choice in ('oui', 'non', 'peut-etre')) not null,
  unique(room_id, card_id, player_id)
);
