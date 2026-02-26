import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-labour',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './labour.component.html',
  styleUrls: ['./labour.component.scss']
})
export class LabourComponent {
  labours = [
    {
      id: 1,
      labourName: 'Rajesh Kumar',
      companyName: 'Tech Solutions Pvt Ltd',
      selectionDate: '2024-01-15',
      embassySubmission: '2024-01-20',
      visaReceived: '2024-02-05',
      flightDate: '2024-02-15',
      description: 'Experienced software engineer with 5 years expertise',
      status: 'Active'
    },
    {
      id: 2,
      labourName: 'Priya Sharma',
      companyName: 'Global Manufacturing Co',
      selectionDate: '2024-01-10',
      embassySubmission: '2024-01-18',
      visaReceived: '2024-02-01',
      flightDate: '2024-02-12',
      description: 'Manufacturing supervisor with quality control experience',
      status: 'Active'
    },
    {
      id: 3,
      labourName: 'Amit Patel',
      companyName: 'Healthcare Plus',
      selectionDate: '2024-01-05',
      embassySubmission: '2024-01-12',
      visaReceived: '2024-01-28',
      flightDate: '2024-02-10',
      description: 'Nurse with emergency response training',
      status: 'On Leave'
    }
  ];

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'active': return 'status-active';
      case 'on leave': return 'status-leave';
      default: return 'status-inactive';
    }
  }

  // Form properties
  isFormVisible = false;
  isViewPopupVisible = false;
  viewLabourDetails: any = null;
  
  labourData = {
    labourName: '',
    companyName: '',
    selectionDate: '',
    embassySubmission: '',
    visaReceived: '',
    flightDate: '',
    description: ''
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
    this.labourData = {
      labourName: '',
      companyName: '',
      selectionDate: '',
      embassySubmission: '',
      visaReceived: '',
      flightDate: '',
      description: ''
    };
  }

  onSubmit() {
    // Here you would typically submit the form data to a service
    console.log('Form submitted:', this.labourData);
    alert(`Labour ${this.labourData.labourName} added successfully!`);
    this.hideAddForm();
    // In a real app, you would add the labour to the list here
  }

  // View methods
  onView(labour: any) {
    this.viewLabourDetails = labour;
    this.isViewPopupVisible = true;
  }

  hideViewPopup() {
    this.isViewPopupVisible = false;
    this.viewLabourDetails = null;
  }

  // Edit methods
  onEdit(labour: any) {
    // Populate form with labour data
    this.labourData = {
      labourName: labour.labourName,
      companyName: labour.companyName,
      selectionDate: labour.selectionDate,
      embassySubmission: labour.embassySubmission,
      visaReceived: labour.visaReceived,
      flightDate: labour.flightDate,
      description: labour.description || '',
    };
    this.isFormVisible = true;
  }

  onUpdate() {
    // Update the labour in the list
    console.log('Form updated:', this.labourData);
    alert(`Labour ${this.labourData.labourName} updated successfully!`);
    this.hideAddForm();
    // In a real app, you would update the labour in the list here
  }
}