import {
  AuthService
} from "./chunk-EFM2YNA2.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-IZ7Q3XDG.js";
import {
  NotificationService
} from "./chunk-B64ZSIGR.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UK5ABDNE.js";

// src/app/features/auth/line-callback/line-callback.component.ts
function LineCallbackComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "div", 4);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E1C\u0E48\u0E32\u0E19 LINE...");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 5);
    \u0275\u0275text(5, "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48");
    \u0275\u0275elementEnd()();
  }
}
function LineCallbackComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "i", 6);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "\u0E40\u0E01\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E1C\u0E34\u0E14\u0E1E\u0E25\u0E32\u0E14");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 5);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 7);
    \u0275\u0275element(7, "i", 8);
    \u0275\u0275text(8, "\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32 Login ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
var LineCallbackComponent = class _LineCallbackComponent {
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  notificationService = inject(NotificationService);
  isLoading = signal(true);
  errorMessage = signal("");
  ngOnInit() {
    const lineUserId = this.route.snapshot.queryParamMap.get("lineUserId");
    const redirect = this.route.snapshot.queryParamMap.get("redirect");
    if (lineUserId) {
      this.loginWithLineUserId(lineUserId, redirect);
    } else {
      this.isLoading.set(false);
      this.errorMessage.set("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 LINE \u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E02\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E19\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E08\u0E32\u0E01 LINE");
    }
  }
  loginWithLineUserId(lineUserId, redirect) {
    this.authService.loginWithLine(lineUserId).subscribe({
      next: () => {
        this.notificationService.success("\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E14\u0E49\u0E27\u0E22 LINE \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
        if (redirect) {
          this.router.navigateByUrl(decodeURIComponent(redirect));
        } else {
          this.router.navigate(["/admin"]);
        }
      },
      error: (error) => {
        console.error("LINE login error:", error);
        this.isLoading.set(false);
        this.errorMessage.set(error.error?.message || "\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48");
      }
    });
  }
  static \u0275fac = function LineCallbackComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LineCallbackComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LineCallbackComponent, selectors: [["app-line-callback"]], decls: 4, vars: 2, consts: [[1, "callback-wrapper"], [1, "callback-card"], [1, "loading-state"], [1, "error-state"], ["role", "status", 1, "spinner-border", "text-success"], [1, "text-muted"], [1, "bi", "bi-exclamation-circle", "text-danger"], ["routerLink", "/login", 1, "btn", "btn-primary", "mt-3"], [1, "bi", "bi-arrow-left", "me-2"]], template: function LineCallbackComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275template(2, LineCallbackComponent_Conditional_2_Template, 6, 0, "div", 2)(3, LineCallbackComponent_Conditional_3_Template, 9, 1, "div", 3);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.isLoading() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorMessage() ? 3 : -1);
    }
  }, dependencies: [RouterLink], styles: ["\n\n.callback-wrapper[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #00B900 0%,\n      #00C300 100%);\n  padding: 2rem;\n}\n.callback-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 20px;\n  padding: 3rem;\n  text-align: center;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);\n  max-width: 400px;\n  width: 100%;\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.loading-state[_ngcontent-%COMP%]   .spinner-border[_ngcontent-%COMP%] {\n  width: 3rem;\n  height: 3rem;\n}\n.loading-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-weight: 600;\n  color: #333;\n}\n.error-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n}\n.error-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n}\n.error-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-weight: 600;\n  color: #333;\n}\n/*# sourceMappingURL=line-callback.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LineCallbackComponent, [{
    type: Component,
    args: [{ selector: "app-line-callback", standalone: true, imports: [RouterLink], template: `
    <div class="callback-wrapper">
      <div class="callback-card">
        @if (isLoading()) {
          <div class="loading-state">
            <div class="spinner-border text-success" role="status"></div>
            <h3>\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E1C\u0E48\u0E32\u0E19 LINE...</h3>
            <p class="text-muted">\u0E01\u0E23\u0E38\u0E13\u0E32\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48</p>
          </div>
        }
        
        @if (errorMessage()) {
          <div class="error-state">
            <i class="bi bi-exclamation-circle text-danger"></i>
            <h3>\u0E40\u0E01\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E1C\u0E34\u0E14\u0E1E\u0E25\u0E32\u0E14</h3>
            <p class="text-muted">{{ errorMessage() }}</p>
            <a routerLink="/login" class="btn btn-primary mt-3">
              <i class="bi bi-arrow-left me-2"></i>\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32 Login
            </a>
          </div>
        }
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;0ebb4d1ff7174e095fd2f68fcc87c20e014e981fc9dd79d535b028fc2ab77e20;E:/program/New folder/ticket-system/frontend/src/app/features/auth/line-callback/line-callback.component.ts */\n.callback-wrapper {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #00B900 0%,\n      #00C300 100%);\n  padding: 2rem;\n}\n.callback-card {\n  background: white;\n  border-radius: 20px;\n  padding: 3rem;\n  text-align: center;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);\n  max-width: 400px;\n  width: 100%;\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.loading-state .spinner-border {\n  width: 3rem;\n  height: 3rem;\n}\n.loading-state h3 {\n  margin: 0;\n  font-weight: 600;\n  color: #333;\n}\n.error-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n}\n.error-state i {\n  font-size: 3rem;\n}\n.error-state h3 {\n  margin: 0;\n  font-weight: 600;\n  color: #333;\n}\n/*# sourceMappingURL=line-callback.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LineCallbackComponent, { className: "LineCallbackComponent", filePath: "src/app/features/auth/line-callback/line-callback.component.ts", lineNumber: 90 });
})();
export {
  LineCallbackComponent
};
//# sourceMappingURL=chunk-4CBHUULN.js.map
