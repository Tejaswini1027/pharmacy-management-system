import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MedicineService } from '../../medicine.service';
import { Order } from '../../medicine.model';
import { TranslatePipe } from '../../translate.pipe';

interface BillItem {
  medicineId: string;
  medicineName: string;
  quantity: number;
  price: number;
  total: number;
}

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [FormsModule, CommonModule, TranslatePipe],
  templateUrl: './billing.html',
  styleUrl: './billing.css'
})
export class Billing implements OnInit {
  private medicineService = inject(MedicineService);
  
  billItems: BillItem[] = [];
  recentOrders: Order[] = [];
  customerName: string = '';
  customerPhone: string = '';
  customerAttached: boolean = false;

  medicineId: string = '';
  medicineName: string = '';
  quantity: number = 0;
  price: number = 0;

  ngOnInit() {
    this.loadRecentOrders();
  }

  loadRecentOrders() {
    this.medicineService.getOrders().subscribe(orders => {
      this.recentOrders = orders;
    });
  }

  saveCustomerInfo(): void {
    if (!this.customerName || !this.customerPhone) {
      alert('Please enter both customer name and phone number.');
      return;
    }
    this.customerAttached = true;
    alert(`✅ Customer "${this.customerName}" attached to bill!`);
  }

  addItem(): void {
    if (!this.medicineName || this.quantity <= 0 || this.price <= 0) {
      alert('Please fill in all fields');
      return;
    }

    const item: BillItem = {
      medicineId: this.medicineId,
      medicineName: this.medicineName,
      quantity: this.quantity,
      price: this.price,
      total: this.quantity * this.price
    };

    this.billItems.push(item);
    this.clearItem();
  }

  removeItem(index: number): void {
    this.billItems.splice(index, 1);
  }

  clearItem(): void {
    this.medicineId = '';
    this.medicineName = '';
    this.quantity = 0;
    this.price = 0;
  }

  getTotalAmount(): number {
    return this.billItems.reduce((sum, item) => sum + item.total, 0);
  }

  generateBill(): void {
    if (this.billItems.length === 0) {
      alert('Add items to bill first');
      return;
    }
    alert(`✅ Bill generated successfully!\nCustomer: ${this.customerName || 'Walk-in'}\nTotal: ₹${(this.getTotalAmount() * 1.05).toFixed(2)}`);
    this.billItems = [];
    this.customerName = '';
    this.customerPhone = '';
    this.customerAttached = false;
  }
}