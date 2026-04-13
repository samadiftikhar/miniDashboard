import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import FormPage from '../pages/FormPage'
import MainLayout from '../layouts/MainLayout'

const AppRoutes = ({ toggleTheme }: any) => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout toggleTheme={toggleTheme} />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/form" element={<FormPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes