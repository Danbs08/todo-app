import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getRemoteConfig, fetchAndActivate, getValue } from 'firebase/remote-config';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private remoteConfig: any;

  constructor() {
    const app = initializeApp(environment.firebase);
    this.remoteConfig = getRemoteConfig(app);
    this.remoteConfig.settings = {
      minimumFetchIntervalMillis: 3600000,
      fetchTimeoutMillis: 60000
    };
    this.remoteConfig.defaultConfig = {
      show_priority_feature: false,
      show_statistics: true
    };
  }

  async fetchConfig(): Promise<void> {
    try {
      await fetchAndActivate(this.remoteConfig);
    } catch (e) {
      console.warn('Remote config fetch failed, using defaults', e);
    }
  }

  getBoolean(key: string): boolean {
    return getValue(this.remoteConfig, key).asBoolean();
  }

  getString(key: string): string {
    return getValue(this.remoteConfig, key).asString();
  }
}
