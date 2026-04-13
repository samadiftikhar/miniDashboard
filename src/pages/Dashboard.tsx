import { useEffect, useState } from 'react'
import {
    Grid,
    TextField,
    Select,
    MenuItem,
    Box,
    Typography,
    Pagination,
    FormControl,
    InputLabel,
} from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/products/productSlice'
import type { RootState, AppDispatch } from '../app/store'
import ProductCard from '../components/ProductCard'
import useDebounce from '../hooks/useDebounce'
import usePagination from '../hooks/usePagination'

const Dashboard = () => {
    const dispatch = useDispatch<AppDispatch>()
    const { items, loading, error } = useSelector(
        (state: RootState) => state.products
    )

    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search)

    const [sort, setSort] = useState('')

    useEffect(() => {
        dispatch(fetchProducts())
    }, [])

    // FILTER
    let filteredData = items.filter((item: any) =>
        item.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    )

    // SORT
    if (sort === 'price') {
        filteredData = [...filteredData].sort((a, b) => a.price - b.price)
    }

    if (sort === 'name') {
        filteredData = [...filteredData].sort((a, b) =>
            a.title.localeCompare(b.title)
        )
    }

    // PAGINATION
    const { page, setPage, totalPages, currentData } =
        usePagination(filteredData)


    //  ERROR
    if (error)
        return (
            <Typography color="error" sx={{ textAlign: 'center' }}>
                {error}
            </Typography>
        )

    return (
        <Box sx={{ py: { xs: 1, sm: 2 } }}>
            {/* FILTER + SORT */}
            <Grid container spacing={2} sx={{ mb: 3, alignItems: 'stretch' }}>
                <Grid size={{ xs: 12, sm: 8, md: 6 }}>
                    <TextField
                        fullWidth
                        label="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        size="small"
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 4, md: 3 }}>
                    <FormControl fullWidth size="small">
                        <InputLabel id="sort-label">Sort By</InputLabel>
                        <Select
                            labelId="sort-label"
                            value={sort}
                            label="Sort By"
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <MenuItem value="">None</MenuItem>
                            <MenuItem value="price">Price</MenuItem>
                            <MenuItem value="name">Name</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
            </Grid>

            {/* PRODUCT GRID */}
            <Grid container spacing={3}>
                {currentData.map((product: any) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
                        <ProductCard product={product} />
                    </Grid>
                ))}
            </Grid>

            {!loading && !error && currentData.length === 0 && (
                <Typography variant="body1" sx={{ mt: 5, textAlign: 'center' }}>
                    No products found for your current search.
                </Typography>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={(_, value) => setPage(value)}
                        color="primary"
                    />
                </Box>
            )}
        </Box>
    )
}

export default Dashboard