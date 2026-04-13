import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
} from '@mui/material'
import { Link } from 'react-router-dom'
import DarkModeIcon from '@mui/icons-material/DarkMode'

const Navbar = ({ toggleTheme }: any) => {
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    MiniDashboard
                </Typography>

                <Button color="inherit" component={Link} to="/">
                    Dashboard
                </Button>

                <Button color="inherit" component={Link} to="/form">
                    Form
                </Button>

                <IconButton color="inherit" onClick={toggleTheme}>
                    <DarkModeIcon />
                </IconButton>
            </Toolbar>
        </AppBar>
    )
}

export default Navbar