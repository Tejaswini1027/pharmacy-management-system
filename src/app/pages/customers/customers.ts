import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Customer } from '../../medicine.model';
import { MedicineService } from '../../medicine.service';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [FormsModule, CommonModule, TranslatePipe],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class Customers implements OnInit {

  customerName: string = '';
  email: string = '';
  phone: string = '';
  address: string = '';

  customers: Customer[] = [];
  editId: string | null = null;
  showForm: boolean = false;

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.medicineService.getCustomers().subscribe(customers => {
      this.customers = customers;
    });
  }

  addCustomer(): void {
    if (!this.customerName || !this.email || !this.phone) {
      alert('Please fill in all required fields');
      return;
    }

    const customer: Customer = {
      id: '',
      name: this.customerName,
      email: this.email,
      phone: this.phone,
      address: this.address
    };

    this.medicineService.addCustomer(customer);
    this.clearForm();
    this.showForm = false;
  }

  editCustomer(customer: Customer): void {
    this.editId = customer.id;
    this.customerName = customer.name;
    this.email = customer.email;
    this.phone = customer.phone;
    this.address = customer.address;
    this.showForm = true;
  }

  deleteCustomer(id: string): void {
    if (confirm('Are you sure?')) {
      this.customers = this.customers.filter(c => c.id !== id);
    }
  }

  clearForm(): void {
    this.customerName = '';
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
