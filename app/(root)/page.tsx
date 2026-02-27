import React from 'react';
import { Typography, List, ListItem, ListItemText, Grid, Container } from '@mui/material';

const HomePage = () => (
    <Container
        maxWidth="xl"
        sx={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 100%)',
        }}
    >
        <Grid container spacing={2} justifyContent="center">
            <Grid
                item
                xs={12}
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    p: 6,
                    backgroundColor: 'white',
                    borderRadius: 4,
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    maxWidth: 600,
                }}
            >
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: 700,
                        mb: 2,
                        letterSpacing: '-0.5px',
                    }}
                >
                    Novalis Todolist
                </Typography>

                <Typography
                    variant="h6"
                    sx={{
                        color: 'text.secondary',
                        fontWeight: 400,
                    }}
                >
                    Organize your tasks
                </Typography>
            </Grid>
        </Grid>
    </Container>
);
export default HomePage;
