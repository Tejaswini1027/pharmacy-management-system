import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Medicine } from '../../medicine.model';
import { MedicineService } from '../../medicine.service';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-medicines',
  standalone: true,
  imports: [FormsModule, CommonModule, TranslatePipe],
  templateUrl: './medicines.html',
  styleUrl: './medicines.css'
})
export class Medicines implements OnInit {

  medicineName: string = '';
  company: string = '';
  price: number = 0;
  stock: number = 0;
  expiryDate: string = '';
  dosage: string = '';
  batch: string = '';

  medicines: Medicine[] = [];
  editId: string | null = null;
  
  filterText: string = '';
  sortBy: string = 'name';

  showForm: boolean = false;

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines(): void {
    this.medicineService.getMedicines().subscribe(medicines => {
      this.medicines = medicines;
    });
  }

  // =========================
  // CREATE
  // =========================
  addMedicine(): void {
    if (!this.medicineName || !this.company || this.price <= 0 || this.stock < 0) {
      alert('Please fill in all required fields');
      return;
    }

    const medicine: Medicine = {
      id: '',
      name: this.medicineName,
      company: this.company,
      price: this.price,
      stock: this.stock,
      expiryDate: this.expiryDate,
      dosage: this.dosage,
      batch: this.batch,
      createdAt: new Date().toISOString()
    };

    this.medicineService.addMedicine(medicine);
    this.clearForm();
    this.showForm = false;
  }

  // =========================
  // DELETE
  // =========================
  deleteMedicine(id: string): void {
    if (confirm('Are you sure you want to delete this medicine?')) {
      this.medicineService.deleteMedicine(id);
      if (this.editId === id) {
        this.clearForm();
      }
    }
  }

  // =========================
  // EDIT
  // =========================
  editMedicine(medicine: Medicine): void {
    this.editId = medicine.id;
    this.medicineName = medicine.name;
    this.company = medicine.company;
    this.price = medicine.price;
    this.stock = medicine.stock;
    this.expiryDate = medicine.expiryDate;
    this.dosage = medicine.dosage || '';
    this.batch = medicine.batch || '';
    this.showForm = true;
    window.scrollTo(0, 0);
  }

  // =========================
  // UPDATE
  // =========================
  updateMedicine(): void {
    if (!this.editId) return;

    if (!this.medicineName || !this.company || this.price <= 0 || this.stock < 0) {
      alert('Please fill in all required fields');
      return;
    }

    const medicine: Medicine = {
      id: this.editId,
      name: this.medicineName,
      company: this.company,
      price: this.price,
      stock: this.stock,
      expiryDate: this.expiryDate,
      dosage: this.dosage,
      batch: this.batch
    };

    this.medicineService.updateMedicine(this.editId, medicine);
    this.clearForm();
    this.showForm = false;
  }

  // =========================
  // CLEAR FORM
  // =========================
  clearForm(): void {
    this.medicineName = '';
    this.company = '';
    this.price = 0;
    this.stock = 0;
    this.expiryDate = '';
    this.dosage = '';
    this.batch = '';
    this.editId = null;
  }

  cancelEdit(): void {
    this.clearForm();
    this.showForm = false;
  }

  // =========================
  // FILTER & SEARCH
  // =========================
  getFilteredMedicines(): Medicine[] {
    let filtered = this.medicines;

    if (this.filterText) {
      const text = this.filterText.toLowerCase();
      filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(text) ||
        m.company.toLowerCase().includes(text)
      );
    }

    return filtered.sort((a, b) => {
      switch (this.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'stock':
          return b.stock - a.stock;
        case 'price':
          return b.price - a.price;
        case 'expiry':
          return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
        default:
          return 0;
      }
    });
  }

  // =========================
  // DASHBOARD METHODS
  // =========================

  getTotalMedicines(): number {
    return this.medicines.length;
  }

  getTotalStock(): number {
    return this.medicines.reduce((sum, m) => sum + m.stock, 0);
  }

  getLowStockCount(): number {
    return this.medicines.filter(m => m.stock < 10).length;
  }

  getExpiredCount(): number {
    const today = new Date().toISOString().split('T')[0];
    return this.medicines.filter(m => m.expiryDate < today).length;
  }

  getStockStatus(stock: number): string {
    if (stock === 0) return 'critical';
    if (stock < 10) return 'low';
    if (stock < 20) return 'medium';
    return 'high';
  }
}