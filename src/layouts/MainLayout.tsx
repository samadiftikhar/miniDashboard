import { Container } from '@mui/material'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = ({ toggleTheme }: any) => {
    return (
        <>
            <Navbar toggleTheme={toggleTheme} />
            <Container maxWidth="lg" sx={{ mt: { xs: 2, sm: 3, md: 4 }, pb: { xs: 3, sm: 4 } }}>
                <Outlet />
            </Container>
        </>
    )
}

export default MainLayout