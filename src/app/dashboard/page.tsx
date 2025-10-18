import { Typography, Grid } from '@mui/material';
import ModuleCard from '@/components/ModuleCard';

// Importamos los iconos que vamos a usar de Material Icons
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import MenuBookIcon from '@mui/icons-material/MenuBook';

// Definimos los datos de nuestros módulos en un array para mantener el código limpio
const modules = [
  {
    title: 'Ventas',
    description: 'Gestión de clientes, facturación y cuentas por cobrar.',
    icon: PointOfSaleIcon,
  },
  {
    title: 'Compras',
    description: 'Gestión de proveedores, órdenes y cuentas por pagar.',
    icon: ShoppingBagIcon,
  },
  {
    title: 'Inventario',
    description: 'Control de stock, almacenes y costos de productos.',
    icon: InventoryIcon,
  },
  {
    title: 'Talento Humano',
    description: 'Administración de empleados y procesamiento de nóminas.',
    icon: PeopleIcon,
  },
  {
    title: 'Tesorería',
    description: 'Manejo de bancos, cajas y flujo de efectivo.',
    icon: AccountBalanceIcon,
  },
  {
    title: 'Contabilidad',
    description: 'Plan de cuentas, asientos y estados financieros.',
    icon: MenuBookIcon,
  },
];

export default function DashboardPage() {
  return (
    <>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Módulos del Sistema
      </Typography>
      <Grid container spacing={4}>
        {modules.map((module) => (
          // Hacemos que la cuadrícula sea responsive
          // xs=12 (ocupa todo el ancho en pantallas extra pequeñas)
          // sm=6 (ocupa la mitad en pantallas pequeñas)
          // md=4 (ocupa un tercio en pantallas medianas y grandes)
          <Grid item xs={12} sm={6} md={4} key={module.title}>
            <ModuleCard
              title={module.title}
              description={module.description}
              icon={module.icon}
            />
          </Grid>
        ))}
      </Grid>
    </>
  );
}