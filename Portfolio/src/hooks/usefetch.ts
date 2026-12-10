import { useEffect, useState } from "react"

export const useFetch = <T, >(url: string) => {
    const [ apiData, setaApiData ] = useState<T | null>(null)
    const [ isLoading, setIsLoading ] = useState(true)
    const [ error, setError ] = useState<string | null>(null)

    useEffect(() => {
        if (!url) {
            setaApiData(null)
            setIsLoading(false)
            return
        }

        setIsLoading(true)
        setError(null)

        fetch(url, { cache: "no-store"})
        .then(response =>
            response.ok
                ? response.json()
                : Promise.reject("Something went wrong"))

        .then(data => setaApiData(data))
        .catch(error => setError(error))
        .finally(() => setIsLoading(false))
    }, [url])

    return { apiData, isLoading, error}
}