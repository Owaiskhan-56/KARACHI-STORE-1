import { useMemo } from "react";
import { useAuth } from "@clerk/react";
import api from "../services/api";

const useApi = () => {
  const { getToken } = useAuth();

  return useMemo(() => {
    const config = async () => {
      const token = await getToken();
      return { headers: { Authorization: `Bearer ${token}` } };
    };

    return {
      get: async (url) => api.get(url, await config()),
      post: async (url, data) => api.post(url, data, await config()),
      put: async (url, data) => api.put(url, data, await config()),
      delete: async (url) => api.delete(url, await config()),
    };
  }, [getToken]);
};

export default useApi;