'use client';

import { AppBar, Box, IconButton, Link, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import NextLink from 'next/link';
import { productsData } from '@/data/productsData';
import { AccountData } from '@/data/account';

export default function Footer() {
  const handleClick = () => {
    window.scrollTo({
      top: 0,
    });
  };
  return (
    <AppBar component="footer" position="static" color="inherit">
      <Box>
        <Grid container sx={{ my: 2 }}>
          <Grid
            size={{ xs: 12, md: 4 }}
            sx={{
              textAlign: 'center',
              paddingTop: 1,
              display: { xs: 'none', md: 'block' },
            }}
          >
            <Typography
              component={NextLink}
              href="/"
              color="inherit"
              sx={{
                textDecoration: 'none',
                letterSpacing: 1,
                fontSize: 12,
                fontWeight: 450,
              }}
            >
              © 2023 Taishi Isomura
            </Typography>
          </Grid>
          <Grid container size={{ xs: 12, md: 8 }}>
            <Grid size={3}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  '@media screen and (max-width:490px)': { fontSize: 12 },
                }}
              >
                <Box component="ul" aria-labelledby="category-a" sx={{ pl: 2 }}>
                  <li>
                    <Link
                      component={NextLink}
                      href="/profile"
                      underline="none"
                      color="inherit"
                      onClick={() => {
                        handleClick();
                      }}
                    >
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      component={NextLink}
                      href="/products"
                      underline="none"
                      color="inherit"
                      onClick={() => {
                        handleClick();
                      }}
                    >
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      component={NextLink}
                      href="/history"
                      underline="none"
                      color="inherit"
                      onClick={() => {
                        handleClick();
                      }}
                    >
                      History
                    </Link>
                  </li>
                </Box>
              </Box>
            </Grid>
            <Grid size={5}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  '@media screen and (max-width:490px)': { fontSize: 12 },
                }}
              >
                <Box component="ul" aria-labelledby="category-b" sx={{ pl: 2 }}>
                  {productsData.map((product, index) => (
                    <li key={index}>
                      <Link
                        href={product.url}
                        underline="none"
                        color="inherit"
                        target="_blank"
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </Box>
              </Box>
            </Grid>
            <Grid size={4}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  '@media screen and (max-width:490px)': { fontSize: 12 },
                }}
              >
                <Box component="ul" aria-labelledby="category-c" sx={{ pl: 2 }}>
                  <li>
                    <Link
                      underline="none"
                      color="inherit"
                      href="https://highschl.educa.nagoya-u.ac.jp/"
                      target="_blank"
                    >
                      高校HP
                    </Link>
                  </li>
                  <li>
                    <Link
                      underline="none"
                      color="inherit"
                      href="https://www.denpa.ac.jp/"
                      target="_blank"
                    >
                      専門学校HP
                    </Link>
                  </li>
                </Box>
              </Box>
            </Grid>
          </Grid>
          <Grid
            size={12}
            container
            sx={{
              fontSize: '12px',
              marginRight: { md: 2 },
              mx: 2,
              justifyContent: { xs: 'space-between', md: 'right' },
              alignItems: 'center',
              flexDirection: { xs: 'column', sm: 'row' },
            }}
          >
            <Grid
              sx={{
                order: { xs: 2, sm: 1 },
                display: { xs: 'block', md: 'none' },
              }}
            >
              <Typography
                component={NextLink}
                href="/"
                color="inherit"
                sx={{
                  textDecoration: 'none',
                  letterSpacing: 1,
                  fontSize: 12,
                  fontWeight: 400,
                }}
              >
                © 2023 Taishi Isomura
              </Typography>
            </Grid>
            <Grid container columnSpacing={1} sx={{ order: { xs: 1, sm: 2 } }}>
              {AccountData.map((account, index) => (
                <Grid key={index}>
                  <IconButton href={account.href} target="_blank">
                    {account.Icon}
                  </IconButton>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </AppBar>
  );
}
