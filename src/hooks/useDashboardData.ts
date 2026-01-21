import { useQuery } from '@tanstack/react-query';
import { dashboardAPI } from '@/services/api';

export const useDashboardData = () => {
    return useQuery({
        queryKey: ['dashboardData'],
        queryFn: dashboardAPI.getData,
        refetchInterval: 5000, // Refetch every 5 seconds for live data
        retry: 1,
    });
};
