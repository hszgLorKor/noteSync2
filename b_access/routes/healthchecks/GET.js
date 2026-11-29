import axios from 'axios';

export default async function healthHandler(req, res, components) {
    const results = {};
    const checks = components.map(async ([serviceName, serviceUrl]) => {
        if (!serviceUrl) {
            results[serviceName] = {
                status: 'unhealthy',
                message: `URL not configured.`,
                uptime: null
            };
            return;
        }

        try {
            const response = await axios.get(`${serviceUrl}/health`, {
                timeout: 1000 // Increased to 1s to be safer than 0.5s
            });

            if (response.status >= 200 && response.status < 300) {
                // Look for message and uptime in the response body
                const data = response.data;
                results[serviceName] = {
                    status: 'healthy',
                    message: data.message || (typeof data === 'string' ? data : 'Healthy'),
                    uptime: data.uptime || null // <--- EXTRACT UPTIME HERE
                };
            } else {
                results[serviceName] = {
                    status: 'unhealthy',
                    message: `Status ${response.status}`,
                    uptime: null
                };
            }
        } catch (error) {
            let errorMsg = 'Error';
            if (axios.isAxiosError(error)) {
                errorMsg = error.response?.data?.message || error.code || error.message;
            }
            results[serviceName] = {
                status: 'unhealthy',
                message: errorMsg,
                uptime: null
            };
        }
    });

    await Promise.all(checks);
    res.status(200).json(results);
}
