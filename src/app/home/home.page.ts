import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BackgroundRunner } from '@capacitor/background-runner';
import { IonAvatar, IonButton, IonContent, IonHeader, IonItem, IonLabel, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonAvatar, IonItem, IonButton, CommonModule
  ],
})
export class HomePage {
  user: any = null;

  constructor() {
    this.init();
  } // Request permissions for background tasks

  async init() {
    try {
      const permissions = await BackgroundRunner.requestPermissions({
        apis: ['notifications', 'geolocation'],
      });
      console.log('permissions', permissions);
    } catch (err) {
      console.log(`ERROR: ${err}`);
    }
  }

  // Test the background fetch
  async performBackgroundFetch() {
    const result = await BackgroundRunner.dispatchEvent({
      label: 'com.capacitor.background.check',
      event: 'fetchTest',
      details: {},
    });
    this.user = result;
  };

  // Test the background fetch
  async performBackgroundFetchPOST() {
    const result = await BackgroundRunner.dispatchEvent({
      label: 'com.capacitor.background.check',
      event: 'fetchPOSTTest',
      details: {},
    });
    console.log('Background Fetch POST Result:', result);
  };
}
