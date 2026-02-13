import {
  AuthService
} from "./chunk-EFM2YNA2.js";
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-IZ7Q3XDG.js";
import {
  NotificationService
} from "./chunk-B64ZSIGR.js";
import {
  Component,
  NgClass,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-UK5ABDNE.js";

// src/app/shared/components/toast-container/toast-container.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ToastContainerComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
    \u0275\u0275element(2, "i", 3);
    \u0275\u0275elementStart(3, "strong", 4);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 5);
    \u0275\u0275listener("click", function ToastContainerComponent_For_2_Template_button_click_5_listener() {
      const toast_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.notificationService.remove(toast_r2.id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 6);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const toast_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.getToastClass(toast_r2.type));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.getIconClass(toast_r2.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getTitle(toast_r2.type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", toast_r2.message, " ");
  }
}
var ToastContainerComponent = class _ToastContainerComponent {
  notificationService = inject(NotificationService);
  getToastClass(type) {
    return `toast-${type}`;
  }
  getIconClass(type) {
    const iconMap = {
      "success": "bi-check-circle-fill text-success",
      "error": "bi-x-circle-fill text-danger",
      "warning": "bi-exclamation-triangle-fill text-warning",
      "info": "bi-info-circle-fill text-info"
    };
    return iconMap[type] || "bi-bell";
  }
  getTitle(type) {
    const titleMap = {
      "success": "\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08",
      "error": "\u0E02\u0E49\u0E2D\u0E1C\u0E34\u0E14\u0E1E\u0E25\u0E32\u0E14",
      "warning": "\u0E04\u0E33\u0E40\u0E15\u0E37\u0E2D\u0E19",
      "info": "\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"
    };
    return titleMap[type] || "\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19";
  }
  static \u0275fac = function ToastContainerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastContainerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastContainerComponent, selectors: [["app-toast-container"]], decls: 3, vars: 0, consts: [[1, "toast-container", "position-fixed", "top-0", "end-0", "p-3", 2, "z-index", "1100"], ["role", "alert", 1, "toast", "show", "animate-slide-in", 3, "ngClass"], [1, "toast-header"], [1, "bi", "me-2", 3, "ngClass"], [1, "me-auto"], ["type", "button", 1, "btn-close", 3, "click"], [1, "toast-body"]], template: function ToastContainerComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275repeaterCreate(1, ToastContainerComponent_For_2_Template, 8, 4, "div", 1, _forTrack0);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.notificationService.toasts());
    }
  }, dependencies: [NgClass], styles: ["\n\n.toast[_ngcontent-%COMP%] {\n  min-width: 280px;\n}\n.toast-success[_ngcontent-%COMP%] {\n  border-left: 4px solid #198754;\n}\n.toast-error[_ngcontent-%COMP%] {\n  border-left: 4px solid #dc3545;\n}\n.toast-warning[_ngcontent-%COMP%] {\n  border-left: 4px solid #ffc107;\n}\n.toast-info[_ngcontent-%COMP%] {\n  border-left: 4px solid #0dcaf0;\n}\n/*# sourceMappingURL=toast-container.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastContainerComponent, [{
    type: Component,
    args: [{ selector: "app-toast-container", standalone: true, imports: [NgClass], template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1100;">
      @for (toast of notificationService.toasts(); track toast.id) {
        <div 
          class="toast show animate-slide-in" 
          [ngClass]="getToastClass(toast.type)"
          role="alert"
        >
          <div class="toast-header">
            <i class="bi me-2" [ngClass]="getIconClass(toast.type)"></i>
            <strong class="me-auto">{{ getTitle(toast.type) }}</strong>
            <button 
              type="button" 
              class="btn-close" 
              (click)="notificationService.remove(toast.id)"
            ></button>
          </div>
          <div class="toast-body">
            {{ toast.message }}
          </div>
        </div>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;e1cabd661205dd5a57b0720009565bebcca82179a482978f5a32d97856792e0e;E:/program/New folder/ticket-system/frontend/src/app/shared/components/toast-container/toast-container.component.ts */\n.toast {\n  min-width: 280px;\n}\n.toast-success {\n  border-left: 4px solid #198754;\n}\n.toast-error {\n  border-left: 4px solid #dc3545;\n}\n.toast-warning {\n  border-left: 4px solid #ffc107;\n}\n.toast-info {\n  border-left: 4px solid #0dcaf0;\n}\n/*# sourceMappingURL=toast-container.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastContainerComponent, { className: "ToastContainerComponent", filePath: "src/app/shared/components/toast-container/toast-container.component.ts", lineNumber: 41 });
})();

// src/app/layout/main-layout/main-layout.component.ts
function MainLayoutComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275listener("click", function MainLayoutComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSidebar());
    });
    \u0275\u0275elementEnd();
  }
}
var MainLayoutComponent = class _MainLayoutComponent {
  authService = inject(AuthService);
  sidebarOpen = signal(false);
  toggleSidebar() {
    this.sidebarOpen.update((open) => !open);
  }
  closeSidebarOnMobile() {
    if (window.innerWidth <= 768) {
      this.sidebarOpen.set(false);
    }
  }
  logout() {
    this.authService.logout();
  }
  getRoleName(role) {
    const map = {
      "admin": "\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E30\u0E1A\u0E1A",
      "manager": "\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32/\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23",
      "technician": "\u0E0A\u0E48\u0E32\u0E07\u0E40\u0E17\u0E04\u0E19\u0E34\u0E04",
      "user": "\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19"
    };
    return map[role] || role;
  }
  static \u0275fac = function MainLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MainLayoutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MainLayoutComponent, selectors: [["app-main-layout"]], decls: 67, vars: 5, consts: [[1, "sidebar-overlay"], [1, "layout-wrapper"], [1, "sidebar"], [1, "sidebar-header"], [1, "logo"], [1, "logo-icon"], [1, "bi", "bi-ticket-detailed"], [1, "logo-text"], [1, "logo-title"], [1, "logo-subtitle"], [1, "sidebar-close", "hide-desktop", 3, "click"], [1, "bi", "bi-x-lg"], [1, "sidebar-nav"], [1, "nav-section"], [1, "nav-section-title"], ["routerLink", "/admin/tickets", "routerLinkActive", "active", 1, "nav-item", 3, "click"], [1, "bi", "bi-list-task"], ["routerLink", "/admin/categories", "routerLinkActive", "active", 1, "nav-item", 3, "click"], [1, "bi", "bi-tags"], ["routerLink", "/admin/departments", "routerLinkActive", "active", 1, "nav-item", 3, "click"], [1, "bi", "bi-building"], ["routerLink", "/admin/users", "routerLinkActive", "active", 1, "nav-item", 3, "click"], [1, "bi", "bi-people"], ["routerLink", "/admin/reports", "routerLinkActive", "active", 1, "nav-item", 3, "click"], [1, "bi", "bi-bar-chart-line"], ["routerLink", "/dashboard", 1, "nav-item", 3, "click"], [1, "bi", "bi-display"], [1, "sidebar-footer"], [1, "user-info"], [1, "user-avatar"], [1, "bi", "bi-person-circle"], [1, "user-details"], [1, "user-name"], [1, "user-role"], ["title", "\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A", 1, "logout-btn", 3, "click"], [1, "bi", "bi-box-arrow-right"], [1, "main-content"], [1, "mobile-header", "hide-desktop"], [1, "menu-toggle", 3, "click"], [1, "bi", "bi-list"], [1, "mobile-title"], [1, "mobile-user", 3, "click"], [1, "content-wrapper"], [1, "sidebar-overlay", 3, "click"]], template: function MainLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, MainLayoutComponent_Conditional_0_Template, 1, 0, "div", 0);
      \u0275\u0275elementStart(1, "div", 1)(2, "aside", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5);
      \u0275\u0275element(6, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 7)(8, "span", 8);
      \u0275\u0275text(9, "Ticket System");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "span", 9);
      \u0275\u0275text(11, "\u0E23\u0E30\u0E1A\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "button", 10);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_button_click_12_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275element(13, "i", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "nav", 12)(15, "div", 13)(16, "span", 14);
      \u0275\u0275text(17, "\u0E40\u0E21\u0E19\u0E39\u0E2B\u0E25\u0E31\u0E01");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "a", 15);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_a_click_18_listener() {
        return ctx.closeSidebarOnMobile();
      });
      \u0275\u0275element(19, "i", 16);
      \u0275\u0275elementStart(20, "span");
      \u0275\u0275text(21, "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 Ticket");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "a", 17);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_a_click_22_listener() {
        return ctx.closeSidebarOnMobile();
      });
      \u0275\u0275element(23, "i", 18);
      \u0275\u0275elementStart(24, "span");
      \u0275\u0275text(25, "\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E1B\u0E31\u0E0D\u0E2B\u0E32");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "a", 19);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_a_click_26_listener() {
        return ctx.closeSidebarOnMobile();
      });
      \u0275\u0275element(27, "i", 20);
      \u0275\u0275elementStart(28, "span");
      \u0275\u0275text(29, "\u0E41\u0E1C\u0E19\u0E01 / \u0E1D\u0E48\u0E32\u0E22");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "a", 21);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_a_click_30_listener() {
        return ctx.closeSidebarOnMobile();
      });
      \u0275\u0275element(31, "i", 22);
      \u0275\u0275elementStart(32, "span");
      \u0275\u0275text(33, "\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "a", 23);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_a_click_34_listener() {
        return ctx.closeSidebarOnMobile();
      });
      \u0275\u0275element(35, "i", 24);
      \u0275\u0275elementStart(36, "span");
      \u0275\u0275text(37, "\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "div", 13)(39, "span", 14);
      \u0275\u0275text(40, "\u0E2D\u0E37\u0E48\u0E19\u0E46");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "a", 25);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_a_click_41_listener() {
        return ctx.closeSidebarOnMobile();
      });
      \u0275\u0275element(42, "i", 26);
      \u0275\u0275elementStart(43, "span");
      \u0275\u0275text(44, "Dashboard TV");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(45, "div", 27)(46, "div", 28)(47, "div", 29);
      \u0275\u0275element(48, "i", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "div", 31)(50, "span", 32);
      \u0275\u0275text(51);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "span", 33);
      \u0275\u0275text(53);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(54, "button", 34);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_button_click_54_listener() {
        return ctx.logout();
      });
      \u0275\u0275element(55, "i", 35);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(56, "main", 36)(57, "header", 37)(58, "button", 38);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_button_click_58_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275element(59, "i", 39);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "span", 40);
      \u0275\u0275text(61, "Ticket System");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "div", 41);
      \u0275\u0275listener("click", function MainLayoutComponent_Template_div_click_62_listener() {
        return ctx.logout();
      });
      \u0275\u0275element(63, "i", 35);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(64, "div", 42);
      \u0275\u0275element(65, "router-outlet");
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(66, "app-toast-container");
    }
    if (rf & 2) {
      let tmp_2_0;
      let tmp_3_0;
      \u0275\u0275conditional(ctx.sidebarOpen() ? 0 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("open", ctx.sidebarOpen());
      \u0275\u0275advance(49);
      \u0275\u0275textInterpolate((tmp_2_0 = ctx.authService.currentUser()) == null ? null : tmp_2_0.displayName);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.getRoleName(((tmp_3_0 = ctx.authService.currentUser()) == null ? null : tmp_3_0.role) || ""));
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive, ToastContainerComponent], styles: ["\n\n.layout-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n}\n.sidebar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: var(--sidebar-width);\n  height: 100vh;\n  background:\n    linear-gradient(\n      180deg,\n      #1e293b 0%,\n      #0f172a 100%);\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  z-index: 1000;\n  transition: transform 0.3s ease;\n}\n.sidebar-header[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.logo-icon[_ngcontent-%COMP%] {\n  width: 45px;\n  height: 45px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary-color),\n      var(--info-color));\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n}\n.logo-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.logo-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.logo-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  opacity: 0.7;\n}\n.sidebar-close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1.25rem;\n  cursor: pointer;\n  padding: 0.5rem;\n}\n.sidebar-nav[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 1rem 0;\n  overflow-y: auto;\n}\n.nav-section[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.nav-section-title[_ngcontent-%COMP%] {\n  display: block;\n  padding: 0.5rem 1.5rem;\n  font-size: 0.7rem;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: rgba(255, 255, 255, 0.4);\n  font-weight: 500;\n}\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 1.5rem;\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n  transition: all 0.2s ease;\n  border-left: 3px solid transparent;\n}\n.nav-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.05);\n  color: #fff;\n}\n.nav-item.active[_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.2);\n  color: #fff;\n  border-left-color: var(--primary-color);\n}\n.nav-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  width: 24px;\n  text-align: center;\n}\n.sidebar-footer[_ngcontent-%COMP%] {\n  padding: 1rem 1.5rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n}\n.user-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.user-avatar[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.25rem;\n}\n.user-details[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.user-name[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.user-role[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.logout-btn[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.2);\n  border: none;\n  color: #f87171;\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.logout-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.3);\n  color: #fca5a5;\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-left: var(--sidebar-width);\n  min-height: 100vh;\n  background: var(--light-color);\n}\n.content-wrapper[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.mobile-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1rem 1.25rem;\n  background: #fff;\n  border-bottom: 1px solid var(--border-color);\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}\n.menu-toggle[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  color: var(--dark-color);\n  cursor: pointer;\n  padding: 0.25rem;\n}\n.mobile-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.mobile-user[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: var(--secondary-color);\n  cursor: pointer;\n}\n.sidebar-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 999;\n}\n@media (max-width: 768px) {\n  .sidebar[_ngcontent-%COMP%] {\n    transform: translateX(-100%);\n  }\n  .sidebar.open[_ngcontent-%COMP%] {\n    transform: translateX(0);\n  }\n  .main-content[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n  .content-wrapper[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n@media (min-width: 769px) {\n  .hide-desktop[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=main-layout.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MainLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-main-layout", standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive, ToastContainerComponent], template: `
    <!-- Mobile Overlay -->
    @if (sidebarOpen()) {
      <div class="sidebar-overlay" (click)="toggleSidebar()"></div>
    }

    <div class="layout-wrapper">
      <!-- Sidebar -->
      <aside class="sidebar" [class.open]="sidebarOpen()">
        <div class="sidebar-header">
          <div class="logo">
            <div class="logo-icon">
              <i class="bi bi-ticket-detailed"></i>
            </div>
            <div class="logo-text">
              <span class="logo-title">Ticket System</span>
              <span class="logo-subtitle">\u0E23\u0E30\u0E1A\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32</span>
            </div>
          </div>
          <button class="sidebar-close hide-desktop" (click)="toggleSidebar()">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        
        <nav class="sidebar-nav">
          <div class="nav-section">
            <span class="nav-section-title">\u0E40\u0E21\u0E19\u0E39\u0E2B\u0E25\u0E31\u0E01</span>
            <a 
              class="nav-item" 
              routerLink="/admin/tickets" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-list-task"></i>
              <span>\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 Ticket</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/categories" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-tags"></i>
              <span>\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E1B\u0E31\u0E0D\u0E2B\u0E32</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/departments" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-building"></i>
              <span>\u0E41\u0E1C\u0E19\u0E01 / \u0E1D\u0E48\u0E32\u0E22</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/users" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-people"></i>
              <span>\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</span>
            </a>
            <a 
              class="nav-item" 
              routerLink="/admin/reports" 
              routerLinkActive="active"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-bar-chart-line"></i>
              <span>\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19</span>
            </a>
          </div>
          
          <div class="nav-section">
            <span class="nav-section-title">\u0E2D\u0E37\u0E48\u0E19\u0E46</span>
            <a 
              class="nav-item" 
              routerLink="/dashboard"
              (click)="closeSidebarOnMobile()"
            >
              <i class="bi bi-display"></i>
              <span>Dashboard TV</span>
            </a>
          </div>
        </nav>
        
        <!-- User info at bottom -->
        <div class="sidebar-footer">
          <div class="user-info">
            <div class="user-avatar">
              <i class="bi bi-person-circle"></i>
            </div>
            <div class="user-details">
              <span class="user-name">{{ authService.currentUser()?.displayName }}</span>
              <span class="user-role">{{ getRoleName(authService.currentUser()?.role || '') }}</span>
            </div>
            <button class="logout-btn" (click)="logout()" title="\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A">
              <i class="bi bi-box-arrow-right"></i>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <!-- Mobile Header -->
        <header class="mobile-header hide-desktop">
          <button class="menu-toggle" (click)="toggleSidebar()">
            <i class="bi bi-list"></i>
          </button>
          <span class="mobile-title">Ticket System</span>
          <div class="mobile-user" (click)="logout()">
            <i class="bi bi-box-arrow-right"></i>
          </div>
        </header>
        
        <div class="content-wrapper">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>

    <!-- Toast Notifications -->
    <app-toast-container></app-toast-container>
  `, styles: ["/* angular:styles/component:scss;83273812324e96df956dad0e5fde1b0c166932f164fd384d0f8f9a9f0fa8cfa0;E:/program/New folder/ticket-system/frontend/src/app/layout/main-layout/main-layout.component.ts */\n.layout-wrapper {\n  display: flex;\n  min-height: 100vh;\n}\n.sidebar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: var(--sidebar-width);\n  height: 100vh;\n  background:\n    linear-gradient(\n      180deg,\n      #1e293b 0%,\n      #0f172a 100%);\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  z-index: 1000;\n  transition: transform 0.3s ease;\n}\n.sidebar-header {\n  padding: 1.5rem;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.logo {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.logo-icon {\n  width: 45px;\n  height: 45px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary-color),\n      var(--info-color));\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n}\n.logo-text {\n  display: flex;\n  flex-direction: column;\n}\n.logo-title {\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.logo-subtitle {\n  font-size: 0.75rem;\n  opacity: 0.7;\n}\n.sidebar-close {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 1.25rem;\n  cursor: pointer;\n  padding: 0.5rem;\n}\n.sidebar-nav {\n  flex: 1;\n  padding: 1rem 0;\n  overflow-y: auto;\n}\n.nav-section {\n  margin-bottom: 1.5rem;\n}\n.nav-section-title {\n  display: block;\n  padding: 0.5rem 1.5rem;\n  font-size: 0.7rem;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: rgba(255, 255, 255, 0.4);\n  font-weight: 500;\n}\n.nav-item {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 1.5rem;\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n  transition: all 0.2s ease;\n  border-left: 3px solid transparent;\n}\n.nav-item:hover {\n  background: rgba(255, 255, 255, 0.05);\n  color: #fff;\n}\n.nav-item.active {\n  background: rgba(79, 70, 229, 0.2);\n  color: #fff;\n  border-left-color: var(--primary-color);\n}\n.nav-item i {\n  font-size: 1.1rem;\n  width: 24px;\n  text-align: center;\n}\n.sidebar-footer {\n  padding: 1rem 1.5rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n}\n.user-info {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.user-avatar {\n  width: 40px;\n  height: 40px;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.25rem;\n}\n.user-details {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.user-name {\n  font-size: 0.9rem;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.user-role {\n  font-size: 0.75rem;\n  color: rgba(255, 255, 255, 0.5);\n}\n.logout-btn {\n  background: rgba(239, 68, 68, 0.2);\n  border: none;\n  color: #f87171;\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.logout-btn:hover {\n  background: rgba(239, 68, 68, 0.3);\n  color: #fca5a5;\n}\n.main-content {\n  flex: 1;\n  margin-left: var(--sidebar-width);\n  min-height: 100vh;\n  background: var(--light-color);\n}\n.content-wrapper {\n  padding: 1.5rem;\n}\n.mobile-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1rem 1.25rem;\n  background: #fff;\n  border-bottom: 1px solid var(--border-color);\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}\n.menu-toggle {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  color: var(--dark-color);\n  cursor: pointer;\n  padding: 0.25rem;\n}\n.mobile-title {\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.mobile-user {\n  font-size: 1.25rem;\n  color: var(--secondary-color);\n  cursor: pointer;\n}\n.sidebar-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 999;\n}\n@media (max-width: 768px) {\n  .sidebar {\n    transform: translateX(-100%);\n  }\n  .sidebar.open {\n    transform: translateX(0);\n  }\n  .main-content {\n    margin-left: 0;\n  }\n  .content-wrapper {\n    padding: 1rem;\n  }\n}\n@media (min-width: 769px) {\n  .hide-desktop {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=main-layout.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MainLayoutComponent, { className: "MainLayoutComponent", filePath: "src/app/layout/main-layout/main-layout.component.ts", lineNumber: 394 });
})();
export {
  MainLayoutComponent
};
//# sourceMappingURL=chunk-6VJJGZDV.js.map
