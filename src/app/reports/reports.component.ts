import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent {
  reports = [
    {
      id: 1,
      title: 'Monthly Company Report',
      type: 'Company',
      date: '2024-01-31',
      status: 'Generated',
      downloads: 142
    },
    {
      id: 2,
      title: 'Labour Attendance Summary',
      type: 'Labour',
      date: '2024-01-31',
      status: 'Generated',
      downloads: 89
    },
    {
      id: 3,
      title: 'System Performance Report',
      type: 'System',
      date: '2024-01-25',
      status: 'Pending',
      downloads: 0
    }
  ];
}