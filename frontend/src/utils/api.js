const BASE_URL = 'http://localhost:5000/api';

/**
 * Generic API fetch helper that automatically attaches
 * tenant and branch context headers.
 */
export const fetchApi = async (endpoint, options = {}) => {
  const tenantId = localStorage.getItem('tenantId');
  const branchId = localStorage.getItem('branchId');

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (tenantId) headers['x-tenant-id'] = tenantId;
  if (branchId) headers['x-branch-id'] = branchId;

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`[API Error] ${endpoint}:`, error);
    throw error;
  }
};
