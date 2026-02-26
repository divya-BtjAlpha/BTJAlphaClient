import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss']
})
export class CompanyComponent {
  companies = [
    {
      id: 1,
      name: 'Tech Solutions Pvt Ltd',
      industry: 'Information Technology',
      employees: 150,
      status: 'Active',
      registrationDate: '2023-01-15',
      contact: 'john@techsolutions.com'
    },
    {
      id: 2,
      name: 'Global Manufacturing Co',
      industry: 'Manufacturing',
      employees: 320,
      status: 'Active',
      registrationDate: '2022-11-20',
      contact: 'info@globalmfg.com'
    },
    {
      id: 3,
      name: 'Healthcare Plus',
      industry: 'Healthcare',
      employees: 85,
      status: 'Pending',
      registrationDate: '2024-01-10',
      contact: 'admin@healthcareplus.com'
    }
  ];

  getStatusClass(status: string): string {
    return status.toLowerCase() === 'active' ? 'status-active' : 'status-pending';
  }

  // Form properties
  isFormVisible = false;
  
  companyData = {
    companyName: '',
    location: '',
    contactPerson: '',
    email: '',
    phoneNumber: ''
  };

  // Methods
  showAddForm() {
    this.isFormVisible = true;
  }

  hideAddForm() {
    this.isFormVisible = false;
    this.resetForm();
  }

  resetForm() {
    this.companyData = {
      companyName: '',
      location: '',
      contactPerson: '',
      email: '',
      phoneNumber: ''
    };
  }

  onSubmit() {
    // Here you would typically submit the form data to a service
    console.log('Form submitted:', this.companyData);
    alert(`Company ${this.companyData.companyName} added successfully!`);
    this.hideAddForm();
    // In a real app, you would add the company to the list here
  }

  // Methods for view, edit, and delete
  isViewPopupVisible = false;
  viewCompanyDetails: any = null;
  isEditFormVisible = false;
  
  onView(company: any) {
    this.viewCompanyDetails = company;
    this.isViewPopupVisible = true;
  }

  onEdit(company: any) {
    // Populate form with company data
    this.companyData = {
      companyName: company.name,
      location: company.industry,
      contactPerson: '', // Using empty string for contact person
      email: company.contact,
      phoneNumber: '' // Using empty string for phone number
    };
    // Show edit form instead of add form
    this.isFormVisible = false;
    this.isEditFormVisible = true;
  }

  hideViewPopup() {
    this.isViewPopupVisible = false;
    this.viewCompanyDetails = null;
  }

  hideEditForm() {
    this.isEditFormVisible = false;
    this.resetForm();
  }

  onUpdate() {
    // Update the company in the list
    console.log('Form updated:', this.companyData);
    alert(`Company ${this.companyData.companyName} updated successfully!`);
    this.hideEditForm();
    // In a real app, you would update the company in the list here
  }

  onDelete(company: any) {
    console.log('Delete company:', company);
    if (confirm(`Are you sure you want to delete ${company.name}?`)) {
      // In a real app, you would remove the company from the list
      alert(`${company.name} deleted successfully!`);
    }
  }
}