import { useState, useCallback } from 'react';
import { petsApi } from '../api/pets';
import type { Pet, PetFormData } from '../types';

export function usePets(clientId: string) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPets = useCallback(async () => {
    if (!clientId) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const data = await petsApi.getByClientId(clientId);
      setPets(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch pets');
    } finally {
      setIsLoading(false);
    }
  }, [clientId]);

  const createPet = useCallback(async (pet: PetFormData) => {
    const newPet = await petsApi.create(clientId, pet);
    setPets((prev) => [newPet, ...prev]);
    return newPet;
  }, [clientId]);

  const updatePet = useCallback(async (id: string, pet: Partial<PetFormData>) => {
    const updatedPet = await petsApi.update(id, pet);
    setPets((prev) =>
      prev.map((p) => (p.id === id ? updatedPet : p))
    );
    return updatedPet;
  }, []);

  const deletePet = useCallback(async (id: string) => {
    await petsApi.delete(id);
    setPets((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return {
    pets,
    isLoading,
    error,
    fetchPets,
    createPet,
    updatePet,
    deletePet,
  };
}

