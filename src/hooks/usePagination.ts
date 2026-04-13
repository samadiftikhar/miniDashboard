import { useState } from 'react'

const usePagination = (data: any[], itemsPerPage = 8) => {
    const [page, setPage] = useState(1)

    const totalPages = Math.ceil(data.length / itemsPerPage)

    const currentData = data.slice(
        (page - 1) * itemsPerPage,
        page * itemsPerPage
    )

    return {
        page,
        setPage,
        totalPages,
        currentData,
    }
}

export default usePagination