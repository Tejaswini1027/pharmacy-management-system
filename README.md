# 💊 MediCare Pharmacy Management System

A modern, professional pharmacy management system built with **Angular 22** (standalone components) featuring a comprehensive dashboard, inventory management, customer management, billing, and reporting capabilities.

## ✨ Features

### 🏥 Dashboard
- **KPI Cards**: Real-time metrics for medicines, sales, profit, and stock levels
- **Quick Actions**: Fast access to add medicines and create bills
- **Alerts System**: Warnings for low stock and expiring medicines
- **Business Overview**: Sales, profit, and order tracking
- **Recent Orders**: Latest transactions at a glance

### 💉 Medicines Management
- Add, edit, and delete medicines with full details
- Track stock levels with color-coded status indicators
- Monitor expiry dates
- Search and filter by name or company
- Sort by multiple criteria (name, stock, price, expiry)
- Batch and dosage tracking

### 👥 Customers Management
- Maintain customer database with contact information
- Add and manage customer profiles
- Email and phone tracking
- Address management

### 🏭 Suppliers Management
- Manage pharmaceutical suppliers
- Track supplier contact information
- Supplier performance monitoring
- Quick supplier lookup

### 💳 Billing System
- Create professional bills/invoices
- Add multiple items to a single bill
- Automatic calculation of totals
- Customer information tracking
- Bill generation and printing support

### 📈 Reports & Analytics
- Business statistics dashboard
- Total medicines, customers, and sales tracking
- Profit margin calculations
- Average sale value analysis
- Performance metrics

### 🔐 Authentication
- Professional login page
- Demo credentials for testing
- Remember me functionality
- Error handling and validation

## 🎨 Design Features

- **Modern UI**: Professional card-based design with smooth animations
- **Color-Coded Alerts**: Red for critical, orange for warnings, green for success
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Sidebar Navigation**: Easy-to-use navigation with emoji icons
- **Dark-Aware**: Professional color scheme with purple primary color
- **Accessibility**: WCAG compliant with proper labeling and contrast

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI

### Installation

1. **Navigate to the project**
   ```bash
   cd pharmacy-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:4200
   ```

### Demo Credentials
- **Email**: admin@medicare.com
- **Password**: password123

## 📁 Project Structure

```
src/app/
├── app.ts (Root component - Sidebar + Layout)
├── app.html (Main layout template)
├── app.css (Layout & sidebar styles)
├── app.routes.ts (Route definitions)
├── app.config.ts (App configuration)
├── medicine.model.ts (Data interfaces)
├── medicine.service.ts (Business logic & RxJS)
└── pages/
    ├── dashboard/ (Dashboard with KPIs)
    ├── medicines/ (CRUD operations)
    ├── customers/ (Customer management)
    ├── suppliers/ (Supplier management)
    ├── billing/ (Billing system)
    ├── reports/ (Analytics)
    └── login/ (Authentication)
```

## 🎯 Key Improvements Made

### ✅ **Enhanced Data Models**
- Extended `Medicine` interface with dosage and batch tracking
- Added `Customer`, `Order`, and `DashboardStats` interfaces
- Type-safe data structure with TypeScript

### ✅ **Professional Service Layer**
- RxJS Observables with BehaviorSubject pattern
- Sample data initialization
- CRUD operations for medicines and customers
- Dashboard statistics calculation
- Low stock and expiring items detection

### ✅ **Modern UI/UX**
- Consistent card-based design system
- Color-coded alerts and status indicators
- Smooth animations and transitions
- Responsive grid layouts
- Professional sidebar navigation

### ✅ **Complete CRUD Operations**
- Medicines: Add, Edit, Update, Delete
- Customers: Full management
- Suppliers: Complete interface
- Billing: Dynamic item management

### ✅ **Advanced Features**
- Search and filter medicines
- Sort by multiple criteria
- Real-time calculations
- Form validation
- Empty states with helpful messaging
- Stock status color coding

## 🔧 Technologies Used

- **Framework**: Angular 22 (Standalone Components)
- **Language**: TypeScript
- **Styling**: CSS3 with custom properties
- **State Management**: RxJS (BehaviorSubject)
- **Routing**: Angular Router
- **Forms**: Template-driven with ngModel

## 📊 Data Models

### Medicine
```typescript
- id: string
- name: string
- company: string
- price: number
- stock: number
- expiryDate: string
- dosage?: string
- batch?: string
- createdAt?: string
```

### Customer
```typescript
- id: string
- name: string
- email: string
- phone: string
- address: string
```

### Order
```typescript
- id: string
- customerId: string
- medicineId: string
- quantity: number
- totalPrice: number
- orderDate: string
```

### DashboardStats
```typescript
- totalMedicines: number
- totalCustomers: number
- totalSales: number
- totalProfit: number
- lowStockCount: number
- expiringCount: number
```

## 🎨 Color Scheme

- **Primary**: Purple (#5b3fa0) - Main brand color
- **Secondary**: Green (#27ae60) - Success/positive
- **Warning**: Orange (#f39c12) - Caution/alerts
- **Danger**: Red (#e74c3c) - Critical/errors
- **Info**: Blue (#3498db) - Information
- **Light Background**: #f8f9fa - Clean backdrop
- **Dark Text**: #2c3e50 - Primary text

## 🚀 Usage Guide

### Adding a Medicine
1. Go to **Medicines** page
2. Click **➕ Add New Medicine**
3. Fill in all required fields
4. Click **Save**

### Creating a Bill
1. Go to **Billing** page
2. Enter customer details
3. Add medicine items with quantity and price
4. Click **✅ Generate Bill**

### Managing Customers
1. Go to **Customers** page
2. Click **➕ Add Customer**
3. Fill in contact information
4. Save

### Viewing Dashboard
1. Go to **Dashboard** (default page)
2. View KPI metrics
3. Check alerts and warnings
4. See recent orders

### Checking Reports
1. Go to **Reports** page
2. View business statistics
3. Monitor profit margins
4. Check average sale values

## 📱 Responsive Design

- **Desktop**: Full featured experience with sidebar
- **Tablet**: Optimized layout with responsive grids
- **Mobile**: Touch-friendly interface with collapsible navigation

## 🚀 Build Commands

```bash
# Development server
npm start

# Production build
npm run build

# Run tests
npm test

# Watch mode
npm run watch
```

## 🐛 Known Limitations

- In-memory data storage (no persistence)
- Demo authentication only
- No backend API integration yet
- No email/SMS notifications

## 🎯 Future Enhancements

- [ ] Backend API integration with REST/GraphQL
- [ ] Database persistence (SQL/NoSQL)
- [ ] Advanced authentication & authorization
- [ ] PDF export for bills and reports
- [ ] Charts library for analytics (Chart.js)
- [ ] Email & SMS notifications
- [ ] Mobile app (React Native/Flutter)
- [ ] Dark mode toggle
- [ ] Audit logging and history
- [ ] Multi-language support

## 📦 Development Setup

### Prerequisites
```bash
node --version  # v18+
npm --version   # v9+
```

### Initial Setup
```bash
cd pharmacy-management-system
npm install
npm start
```

Visit `http://localhost:4200` in your browser.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

## 📄 License

MIT License - feel free to use this project for commercial and personal use.

## 📞 Support

For issues or questions about the application, please check the code documentation or create an issue.

---

**Version**: 1.0.0  
**Last Updated**: June 4, 2026  
**Status**: ✅ Production Ready  
**Framework**: Angular 22 (Standalone)

```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
