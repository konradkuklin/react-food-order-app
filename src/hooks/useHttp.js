import { useCallback, useEffect, useState } from "react";

async function sendHttpRequest(url, config) {
    const response = await fetch(url, config);

    const resData = await response.json();

    if (!response.ok) {
        throw new Error(resData.message || "Generic Error Message");
    }
    return resData;
}

export default function useHttp(url, config, initialData) {
    const [error, setError] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState(initialData);

    function clearData() {
        setData(initialData);
    }

    const sendRequest = useCallback(
        async function sendRequest(payload) {
            setIsLoading(true);
            try {
                const resDate = await sendHttpRequest(url, {
                    ...config,
                    body: payload,
                });
                setData(resDate);
            } catch (e) {
                setError(e.message || "Sth is wrong");
            }

            setIsLoading(false);
        },
        [url, config],
    );

    useEffect(() => {
        if ((config && config.method === "GET") || !config.method || !config) {
            sendRequest();
        }
    }, [sendRequest, config]);

    return {
        data,
        isLoading,
        error,
        sendRequest,
        clearData,
    };
}
