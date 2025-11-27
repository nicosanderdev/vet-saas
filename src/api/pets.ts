import { supabase } from '../lib/supabase';
import type { Pet, PetFormData } from '../types';

export const petsApi = {
  async getByClientId(clientId: string): Promise<Pet[]> {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('client_id', clientId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<Pet | null> {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  async create(clientId: string, pet: PetFormData): Promise<Pet> {
    const { data, error } = await supabase
      .from('pets')
      .insert([{ ...pet, client_id: clientId }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, pet: Partial<PetFormData>): Promise<Pet> {
    const { data, error } = await supabase
      .from('pets')
      .update(pet)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('pets')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};

