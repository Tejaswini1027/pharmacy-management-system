import { Pipe, PipeTransform, inject } from '@angular/core';
import { SettingsService } from './settings.service';
import { translations } from './i18n';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform {
  private settingsService = inject(SettingsService);

  transform(value: string | undefined | null): string {
    if (!value) return '';
    const lang = this.settingsService.language() || 'en';
    const dict = translations[lang] || translations['en'];
    return dict[value] !== undefined ? dict[value] : value;
  }
}
