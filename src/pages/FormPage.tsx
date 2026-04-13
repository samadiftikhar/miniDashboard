import { useState } from 'react'
import {
    TextField,
    Button,
    Box,
    Typography,
    Paper,
} from '@mui/material'

import { useSnackbar } from 'notistack'

interface FormData {
    name: string
    email: string
    phone: string
    password: string
}

const FormPage = () => {

    const { enqueueSnackbar } = useSnackbar()

    const [form, setForm] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        password: '',
    })

    const [errors, setErrors] = useState<Partial<FormData>>({})

    // Validation
    const validate = () => {
        let newErrors: Partial<FormData> = {}

        if (!form.name.trim()) {
            newErrors.name = 'Full Name is required'
        }

        if (!form.email) {
            newErrors.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(form.email)) {
            newErrors.email = 'Invalid email format'
        }

        if (!form.phone) {
            newErrors.phone = 'Phone number is required'
        }

        if (!form.password) {
            newErrors.password = 'Password is required'
        } else if (form.password.length < 6) {
            newErrors.password = 'Minimum 6 characters required'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    // Submit handler
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (validate()) {
            enqueueSnackbar('Form submitted successfully!', {
                variant: 'success',
            })

            // reset form
            setForm({
                name: '',
                email: '',
                phone: '',
                password: '',
            })

            setErrors({})
        } else {
            enqueueSnackbar('Please fix the errors in the form', {
                variant: 'error',
            })
        }
    }

    return (
        <Paper
            elevation={2}
            sx={{
                maxWidth: 520,
                mx: 'auto',
                px: { xs: 2, sm: 3 },
                py: { xs: 2.5, sm: 3.5 },
                borderRadius: 3,
            }}
        >
            <Typography variant="h5" sx={{ mb: 3, textAlign: 'center' }}>
                User Registration
            </Typography>

            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
            >
                {/* NAME */}
                <TextField
                    label="Full Name"
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                    error={!!errors.name}
                    helperText={errors.name}
                    fullWidth
                />

                {/* EMAIL */}
                <TextField
                    label="Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                    error={!!errors.email}
                    helperText={errors.email}
                    fullWidth
                />

                {/* PHONE */}
                <TextField
                    label="Phone Number"
                    value={form.phone}
                    onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                    }
                    error={!!errors.phone}
                    helperText={errors.phone}
                    fullWidth
                />

                {/* PASSWORD */}
                <TextField
                    type="password"
                    label="Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                    error={!!errors.password}
                    helperText={errors.password}
                    fullWidth
                />

                {/* SUBMIT BUTTON */}
                <Button
                    variant="contained"
                    size="large"
                    type="submit"
                    sx={{ mt: 1 }}
                >
                    Submit
                </Button>
            </Box>
        </Paper>
    )
}

export default FormPage