import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  stats = [
    {
      title: 'Total Companies',
      value: '142',
      change: '+12%',
      changeType: 'positive',
      icon: 'building',
      color: 'company'
    },
    {
      title: 'Active Labour',
      value: '1,284',
      change: '+8%',
      changeType: 'positive',
      icon: 'hard-hat',
      color: 'labour'
    },
    {
      title: 'Reports Generated',
      value: '56',
      change: '+5%',
      changeType: 'positive',
      icon: 'chart-bar',
      color: 'reports'
    },
    {
      title: 'System Health',
      value: '98%',
      change: '+2%',
      changeType: 'positive',
      icon: 'cog',
      color: 'settings'
    }
  ];

  recentActivities = [
    { id: 1, action: 'New company registered', time: '2 minutes ago', type: 'company' },
    { id: 2, action: 'Labour profile updated', time: '15 minutes ago', type: 'labour' },
    { id: 3, action: 'Monthly report generated', time: '1 hour ago', type: 'reports' },
    { id: 4, action: 'System settings changed', time: '3 hours ago', type: 'settings' }
  ];

  getActivityIcon(type: string): string {
    switch (type) {
      case 'company': return 'building';
      case 'labour': return 'hard-hat';
      case 'reports': return 'chart-bar';
      case 'settings': return 'cog';
      default: return 'info-circle';
    }
  }
}