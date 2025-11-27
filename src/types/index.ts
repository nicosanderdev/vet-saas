export interface User {
  id: string;
  email: string;
  created_at?: string;
}

export interface Client {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  created_at: string;
}

export interface Pet {
  id: string;
  client_id: string;
  name: string;
  species: string | null;
  breed: string | null;
  age: number | null;
  notes: string | null;
  created_at: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export type ClientFormData = Omit<Client, 'id' | 'user_id' | 'created_at'>;
export type PetFormData = Omit<Pet, 'id' | 'client_id' | 'created_at'>;

