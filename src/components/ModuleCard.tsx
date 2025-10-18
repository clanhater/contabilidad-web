'use client';

import { Card, CardActionArea, CardContent, Typography, Box } from '@mui/material';
import { SvgIconComponent } from '@mui/icons-material';

interface ModuleCardProps {
  title: string;
  description: string;
  icon: SvgIconComponent;
}

export default function ModuleCard({ title, description, icon: Icon }: ModuleCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      {/* CardActionArea le da el efecto de que se puede hacer clic */}
      <CardActionArea sx={{ p: 2, height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', textAlign: 'center' }}>
          <Icon sx={{ fontSize: 60, mb: 2 }} color="primary" />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          </CardContent>
        </Box>
      </CardActionArea>
    </Card>
  );
}