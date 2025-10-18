'use client';

import { useState } from 'react';
import { Box, Button, Container, TextField, Typography, Alert } from '@mui/material';
import apiClient from '@/services/api'; // Importamos nuestro cliente de API

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null); // Estado para manejar errores

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null); // Reseteamos el error en cada intento

    try {
      // Hacemos la petición POST a la ruta /auth/login del backend
      const response = await apiClient.post('/auth/login', {
        email: email,
        password: password,
      });

      // Si la petición es exitosa, la respuesta tendrá los datos
      const { access_token } = response.data;

      // ¡ÉXITO! Por ahora, solo mostraremos el token en la consola.
      console.log('Login exitoso, token:', access_token);

      // Aquí guardaremos el token y redirigiremos al usuario en el futuro.
      // Por ejemplo: localStorage.setItem('token', access_token);
      
    } catch (err: any) {
      // Si el backend devuelve un error (ej: 401 Unauthorized), lo capturamos
      console.error('Error de login:', err.response?.data?.message || 'Error inesperado');
      setError(err.response?.data?.message || 'Error al iniciar sesión. Verifique sus credenciales.');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h5">
          Iniciar Sesión
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          {/* Mostramos el mensaje de error si existe */}
          {error && <Alert severity="error">{error}</Alert>}
          
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Correo Electrónico"
            name="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Contraseña"
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Ingresar
          </Button>
        </Box>
      </Box>
    </Container>
  );
}