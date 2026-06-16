import { PERMISSION_CONFIG } from './permissionConfig';

// Ciblage de l'endpoint des configurations réseau de l'établissement
export const WIFI_API_URL = PERMISSION_CONFIG.API_BASE_URL.replace('/permissions', '/network/wifi-allowed');