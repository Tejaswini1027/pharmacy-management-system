import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Medicine, Customer, Order, DashboardStats } from './medicine.model';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {
  private medicines$ = new BehaviorSubject<Medicine[]>([]);
  private customers$ = new BehaviorSubject<Customer[]>([]);
  private orders$ = new BehaviorSubject<Order[]>([]);

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleMedicines: Medicine[] = [
      {
        id: '1',
        name: 'Amoxicillin',
        company: 'Abbott',
        price: 250,
        stock: 8,
        expiryDate: '2024-12-31',
        dosage: '500mg',
        batch: 'BATCH001'
      },
      {
        id: '2',
        name: 'Vitamin D3',
        company: 'Himalaya',
        price: 450,
        stock: 0,
        expiryDate: '2024-06-15',
        dosage: '1000IU',
        batch: 'BATCH002'
      },
      {
        id: '3',
        name: 'Cough Syrup',
        company: 'Crocin',
        price: 120,
        stock: 45,
        expiryDate: '2025-06-30',
        dosage: '100ml',
        batch: 'BATCH003'
      }
    ];

    const sampleCustomers: Customer[] = [
      { id: '1', name: 'Parineet Toag', email: 'parineet@email.com', phone: '7833273534', address: 'Mumbai' },
      { id: '2', name: 'Adelia 20mg', email: 'adelia@email.com', phone: '8883233', address: 'Delhi' }
    ];

    const sampleOrders: Order[] = [
      { id: '1', customerId: '1', medicineId: '1', quantity: 40, totalPrice: 10000, orderDate: '2024-06-01' },
      { id: '2', customerId: '2', medicineId: '2', quantity: 40, totalPrice: 18000, orderDate: '2024-06-02' }
    ];

    this.medicines$.next(sampleMedicines);
    this.customers$.next(sampleCustomers);
    this.orders$.next(sampleOrders);
  }

  getMedicines(): Observable<Medicine[]> {
    return this.medicines$.asObservable();
  }

  addMedicine(medicine: Medicine): void {
    const current = this.medicines$.value;
    medicine.id = (current.length + 1).toString();
    this.medicines$.next([...current, medicine]);
  }

  updateMedicine(id: string, medicine: Medicine): void {
    const current = this.medicines$.value;
    const index = current.findIndex(m => m.id === id);
    if (index > -1) {
      current[index] = { ...medicine, id };
      this.medicines$.next([...current]);
    }
  }

  deleteMedicine(id: string): void {
    const current = this.medicines$.value.filter(m => m.id !== id);
    this.medicines$.next(current);
  }

  getCustomers(): Observable<Customer[]> {
    return this.customers$.asObservable();
  }

  addCustomer(customer: Customer): void {
    const current = this.customers$.value;
    customer.id = (current.length + 1).toString();
    this.customers$.next([...current, customer]);
  }

  getOrders(): Observable<Order[]> {
    return this.orders$.asObservable();
  }

  addOrder(order: Order): void {
    const current = this.orders$.value;
    order.id = (current.length + 1).toString();
    this.orders$.next([...current, order]);
  }

  getDashboardStats(): Observable<DashboardStats> {
    return new Observable(observer => {
      const medicines = this.medicines$.value;
      const customers = this.customers$.value;
      const orders = this.orders$.value;

      const stats: DashboardStats = {
        totalMedicines: medicines.length,
        totalCustomers: customers.length,
        totalSales: orders.reduce((sum, order) => sum + order.totalPrice, 0),
        totalProfit: orders.reduce((sum, order) => sum + (order.totalPrice * 0.3), 0),
        lowStockCount: medicines.filter(m => m.stock < 10).length,
        expiringCount: medicines.filter(m => {
          const expiry = new Date(m.expiryDate);
          const today = new Date();
          const daysToExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
          return daysToExpiry <= 30 && daysToExpiry > 0;
        }).length
      };

      observer.next(stats);
      observer.complete();
    });
  }

  getLowStockMedicines(): Observable<Medicine[]> {
    return new Observable(observer => {
      observer.next(this.medicines$.value.filter(m => m.stock < 10));
      observer.complete();
    });
  }

  getExpiringMedicines(): Observable<Medicine[]> {
    return new Observable(observer => {
      const expiring = this.medicines$.value.filter(m => {
        const expiry = new Date(m.expiryDate);
        const today = new Date();
        const daysToExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return daysToExpiry <= 30 && daysToExpiry > 0;
      });
      observer.next(expiring);
      observer.complete();
    });
  }
}