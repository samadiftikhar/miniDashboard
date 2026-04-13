import { Card, CardContent, CardMedia, Typography, Box } from '@mui/material'

const ProductCard = ({ product }: any) => {
    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                boxShadow: 3,
                transition: '0.3s',
                '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 6,
                },
            }}
        >
            <CardMedia
                component="img"
                height="220"
                image={product.image}
                sx={{ objectFit: 'contain', p: 2, bgcolor: '#f9f9f9' }}
            />

            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, flexGrow: 1 }}>
                <Typography
                    variant="subtitle1"
                    gutterBottom
                    sx={{
                        minHeight: 52,
                        fontWeight: 600,
                        display: '-webkit-box',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                    }}
                >
                    {product.title}
                </Typography>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 'auto',
                    }}
                >
                    <Typography variant="h6" color="primary">
                        ${product.price}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    )
}

export default ProductCard