import { useState, useEffect, useCallback } from 'react';
import { clientsApi } from '../api/clients';
import type { Client, ClientFormData } from '../types';

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClients = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await clientsApi.getAll();
      setClients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch clients');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchClients = useCallback(async (query: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const data = query ? await clientsApi.search(query) : await clientsApi.getAll();
      setClients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search clients');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createClient = useCallback(async (client: ClientFormData) => {
    const newClient = await clientsApi.create(client);
    setClients((prev) => [newClient, ...prev]);
    return newClient;
  }, []);

  const updateClient = useCallback(async (id: string, client: Partial<ClientFormData>) => {
    const updatedClient = await clientsApi.update(id, client);
    setClients((prev) =>
      prev.map((c) => (c.id === id ? updatedClient : c))
    );
    return updatedClient;
  }, []);

  const deleteClient = useCallback(async (id: string) => {
    await clientsApi.delete(id);
    setClients((prev) => prev.filter((c) => c.id !== id));
  }, []);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  return {
    clients,
    isLoading,
    error,
    fetchClients,
    searchClients,
    createClient,
    updateClient,
    deleteClient,
  };
}

