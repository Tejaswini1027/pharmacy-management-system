import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MedicineService } from '../../medicine.service';
import { DashboardStats, Medicine, Order } from '../../medicine.model';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  stats: DashboardStats | null = null;
  lowStockMedicines: Medicine[] = [];
  expiringMedicines: Medicine[] = [];
  recentOrders: Order[] = [];
  currentDate = new Date();
  
  constructor(
    private medicineService: MedicineService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.medicineService.getDashboardStats().subscribe(stats => {
      this.stats = stats;
    });
    this.medicineService.getLowStockMedicines().subscribe(medicines => {
      this.lowStockMedicines = medicines;
    });
    this.medicineService.getExpiringMedicines().subscribe(medicines => {
      this.expiringMedicines = medicines;
    });
    this.medicineService.getOrders().subscribe(orders => {
      this.recentOrders = orders.slice(-5);
    });
  }

  navigateToMedicines(): void {
    this.router.navigate(['/medicines']);
  }

  navigateToBilling(): void {
    this.router.navigate(['/billing']);
  }

  navigateToCustomers(): void {
    this.router.navigate(['/customers']);
  }

  navigateToReports(): void {
    this.router.navigate(['/reports']);
  }
}