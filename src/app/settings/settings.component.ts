import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  settings = {
    notifications: true,
    emailAlerts: false,
    autoBackup: true,
    darkMode: false
  };

  updateSetting(setting: string, value: boolean) {
    // @ts-ignore
    this.settings[setting] = value;
  }
}