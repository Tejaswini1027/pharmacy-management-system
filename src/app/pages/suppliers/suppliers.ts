import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../translate.pipe';

interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

@Component({
  selector: 'app-suppliers',
  standalone: true,
  imports: [FormsModule, CommonModule, TranslatePipe],
  templateUrl: './suppliers.html',
  styleUrl: './suppliers.css'
})
export class Suppliers implements OnInit {
  supplierName: string = '';
  email: string = '';
  phone: string = '';
  address: string = '';

  suppliers: Supplier[] = [
    { id: '1', name: 'Abbott Pharma', email: 'abbott@pharma.com', phone: '9876543210', address: 'Mumbai' },
    { id: '2', name: 'Himalaya Labs', email: 'himalaya@labs.com', phone: '9876543211', address: 'Delhi' }
  ];

  editId: string | null = null;
  showForm: boolean = false;

  ngOnInit(): void {}

  addSupplier(): void {
    if (!this.supplierName || !this.email || !this.phone) {
      alert('Please fill required fields');
      return;
    }
    const supplier: Supplier = {
      id: (this.suppliers.length + 1).toString(),
      name: this.supplierName,
      email: this.email,
      phone: this.phone,
      address: this.address
    };
    this.suppliers.push(supplier);
    this.clearForm();
    this.showForm = false;
  }

  editSupplier(supplier: Supplier): void {
    this.editId = supplier.id;
    this.supplierName = supplier.name;
    this.email = supplier.email;
    this.phone = supplier.phone;
    this.address = supplier.address;
    this.showForm = true;
  }

  deleteSupplier(id: string): void {
    if (confirm('Are you sure?')) {
      this.suppliers = this.suppliers.filter(s => s.id !== id);
    }
  }

  clearForm(): void {
    this.supplierName = '';
    this.email = '';
    this.phone = '';
    this.address = '';
    this.editId = null;
  }

  cancelEdit(): void {
    this.clearForm();
    this.showForm = false;
  }
}
