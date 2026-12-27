import { Component, inject } from '@angular/core';
import { EdgeRulesDataService } from '../../utils/edge-rules-data.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnakeCasePipe } from '../../utils/snake-case.pipe';
import { FormsModule } from '@angular/forms';
import { RippleModule } from 'primeng/ripple';
import { Rule } from '../../utils/EdgeRule.interface';
import { combineLatest } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-active-rules',
  standalone: true,
  imports: [FormsModule, RippleModule],
  templateUrl: './active-rules.component.html',
  styleUrl: './active-rules.component.scss',
})
export class ActiveRulesComponent {
  private service = inject(EdgeRulesDataService);
  private router = inject(Router);
  private slug = new SnakeCasePipe();
  activeRule?: Rule;
  draft = '';
  error = '';

  constructor() {
    combineLatest([inject(ActivatedRoute).paramMap, this.service.activeRules$])
      .pipe(takeUntilDestroyed())
      .subscribe(([params, rules]) => {
        this.activeRule = rules.find(rule => this.slug.transform(rule.name) === params.get('tab'));
        this.draft = this.activeRule?.name ?? '';
        this.error = '';
      });
  }

  save() {
    if (!this.activeRule) return;
    const name = this.draft.trim();
    const slug = this.slug.transform(name);
    const rules = this.service.activeRules$.value;
    if (!slug || rules.some(rule => rule !== this.activeRule && this.slug.transform(rule.name) === slug)) {
      this.error = 'Choose a unique name containing letters or numbers.';
      return;
    }
    this.service.activeRules$.next(
      rules.map(rule => rule === this.activeRule ? { ...rule, name } : rule)
    );
    this.router.navigate(['/edgerules', slug]);
  }
}
