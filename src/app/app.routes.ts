import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Medicines } from './pages/medicines/medicines';
import { Customers } from './pages/customers/customers';
import { Suppliers } from './pages/suppliers/suppliers';
import { Billing } from './pages/billing/billing';
import { Reports } from './pages/reports/reports';
import { Login } from './pages/login/login';
import { NotificationsComponent } from './pages/notifications/notifications';
import { SettingsComponent } from './pages/settings/settings';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'dashboard', component: Dashboard },
  { path: 'medicines', component: Medicines },
  { path: 'customers', component: Customers },
  { path: 'suppliers', component: Suppliers },
  { path: 'billing', component: Billing },
  { path: 'reports', component: Reports },
  { path: 'login', component: Login },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'settings', component: SettingsComponent }
];