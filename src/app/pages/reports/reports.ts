import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicineService } from '../../medicine.service';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports implements OnInit {
  totalMedicines: number = 0;
  totalCustomers: number = 0;
  totalSales: number = 0;
  totalProfit: number = 0;

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.medicineService.getDashboardStats().subscribe(stats => {
      this.totalMedicines = stats.totalMedicines;
      this.totalSales = stats.totalSales;
      this.totalProfit = stats.totalProfit;
    });

    this.medicineService.getCustomers().subscribe(customers => {
      this.totalCustomers = customers.length;
    });
  }
}
