'use client'
import { useEffect, useState } from "react"
import { baseUrl } from "../utility"

type Articles = {
    id: string
    title: string
    description: string
    img: string

}


export function useArticles() {
    const [articles, setArticles] = useState<Articles[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)


    useEffect(() => {
        (async () => {
            try {
                const response = await fetch(`${baseUrl}/articles`)

                if (!response.ok) {
                    throw new Error(`${response.status}: ${response.statusText}`)
                }

                const data = await response.json()
                setArticles(data)


            } catch (err) {
                setError(err instanceof Error ? err.message : 'Something went wrong')
            }
            finally {
                setLoading(false)
            }

        })()
    }, [])

    return { loading, articles, error }


}
