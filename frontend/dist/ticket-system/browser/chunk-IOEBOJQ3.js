import {
  LoadingSpinnerComponent
} from "./chunk-UYG4XZ35.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-S7TJJ252.js";
import {
  Component,
  DatePipe,
  DecimalPipe,
  HttpClient,
  HttpParams,
  __spreadProps,
  __spreadValues,
  environment,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UK5ABDNE.js";

// src/app/features/reports/report-summary/report-summary.component.ts
var _forTrack0 = ($index, $item) => $item.status;
var _forTrack1 = ($index, $item) => $item.categoryId;
var _forTrack2 = ($index, $item) => $item.technicianId;
var _forTrack3 = ($index, $item) => $item.date;
function ReportSummaryComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function ReportSummaryComponent_Conditional_32_For_10_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 39);
  }
}
function ReportSummaryComponent_Conditional_32_For_10_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 40);
  }
}
function ReportSummaryComponent_Conditional_32_For_10_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 41);
  }
}
function ReportSummaryComponent_Conditional_32_For_10_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 42);
  }
}
function ReportSummaryComponent_Conditional_32_For_10_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 43);
  }
}
function ReportSummaryComponent_Conditional_32_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 19);
    \u0275\u0275template(2, ReportSummaryComponent_Conditional_32_For_10_Case_2_Template, 1, 0, "i", 39)(3, ReportSummaryComponent_Conditional_32_For_10_Case_3_Template, 1, 0, "i", 40)(4, ReportSummaryComponent_Conditional_32_For_10_Case_4_Template, 1, 0, "i", 41)(5, ReportSummaryComponent_Conditional_32_For_10_Case_5_Template, 1, 0, "i", 42)(6, ReportSummaryComponent_Conditional_32_For_10_Case_6_Template, 1, 0, "i", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 21)(8, "span", 22);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 23);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const stat_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("data-status", stat_r1.status);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_12_0 = stat_r1.status) === "new" ? 2 : tmp_12_0 === "in_progress" ? 3 : tmp_12_0 === "done" ? 4 : tmp_12_0 === "cancel" ? 5 : 6);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(stat_r1.count);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getStatusText(stat_r1.status));
  }
}
function ReportSummaryComponent_Conditional_32_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 44)(2, "span", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 46);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 47);
    \u0275\u0275element(7, "div", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 49);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cat_r3.categoryName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r3.count);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.getPercent(cat_r3.count), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(10, 5, ctx_r1.getPercent(cat_r3.count), "1.0-0"), "%");
  }
}
function ReportSummaryComponent_Conditional_32_ForEmpty_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "i", 50);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25");
    \u0275\u0275elementEnd()();
  }
}
function ReportSummaryComponent_Conditional_32_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 44)(2, "span", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 46);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 51);
    \u0275\u0275element(7, "div", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 49);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tech_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(tech_r4.technicianName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tech_r4.count);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.getPercent(tech_r4.count), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(10, 5, ctx_r1.getPercent(tech_r4.count), "1.0-0"), "%");
  }
}
function ReportSummaryComponent_Conditional_32_ForEmpty_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "i", 50);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25");
    \u0275\u0275elementEnd()();
  }
}
function ReportSummaryComponent_Conditional_32_For_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "span", 53);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("height", ctx_r1.getBarHeight(day_r5.count), "%");
    \u0275\u0275property("title", day_r5.date + ": " + day_r5.count + " tickets");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r5.count);
  }
}
function ReportSummaryComponent_Conditional_32_For_42_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, day_r6.date, "dd/MM"));
  }
}
function ReportSummaryComponent_Conditional_32_For_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportSummaryComponent_Conditional_32_For_42_Conditional_0_Template, 3, 4, "span");
  }
  if (rf & 2) {
    const \u0275$index_205_r7 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(\u0275$index_205_r7 % 3 === 0 || \u0275$index_205_r7 === ctx_r1.report().dailyTrend.length - 1 ? 0 : -1);
  }
}
function ReportSummaryComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "div", 19);
    \u0275\u0275element(3, "i", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 21)(5, "span", 22);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 23);
    \u0275\u0275text(8, "Ticket \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14");
    \u0275\u0275elementEnd()()();
    \u0275\u0275repeaterCreate(9, ReportSummaryComponent_Conditional_32_For_10_Template, 12, 4, "div", 24, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 25)(12, "div", 26)(13, "div", 27)(14, "h3");
    \u0275\u0275element(15, "i", 28);
    \u0275\u0275text(16, " \u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 29);
    \u0275\u0275repeaterCreate(18, ReportSummaryComponent_Conditional_32_For_19_Template, 11, 8, "div", 30, _forTrack1, false, ReportSummaryComponent_Conditional_32_ForEmpty_20_Template, 4, 0, "div", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 26)(22, "div", 27)(23, "h3");
    \u0275\u0275element(24, "i", 32);
    \u0275\u0275text(25, " \u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 29);
    \u0275\u0275repeaterCreate(27, ReportSummaryComponent_Conditional_32_For_28_Template, 11, 8, "div", 30, _forTrack2, false, ReportSummaryComponent_Conditional_32_ForEmpty_29_Template, 4, 0, "div", 31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 33)(31, "div", 27)(32, "h3");
    \u0275\u0275element(33, "i", 34);
    \u0275\u0275text(34, " \u0E41\u0E19\u0E27\u0E42\u0E19\u0E49\u0E21\u0E23\u0E32\u0E22\u0E27\u0E31\u0E19 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 29)(36, "div", 35)(37, "div", 36);
    \u0275\u0275repeaterCreate(38, ReportSummaryComponent_Conditional_32_For_39_Template, 3, 4, "div", 37, _forTrack3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 38);
    \u0275\u0275repeaterCreate(41, ReportSummaryComponent_Conditional_32_For_42_Template, 1, 1, null, null, _forTrack3);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.report().totalTickets);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.report().byStatus);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r1.report().byCategory);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r1.report().byTechnician);
    \u0275\u0275advance(11);
    \u0275\u0275repeater(ctx_r1.report().dailyTrend);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.report().dailyTrend);
  }
}
var ReportSummaryComponent = class _ReportSummaryComponent {
  http = inject(HttpClient);
  report = signal(null);
  isLoading = signal(false);
  startDate = "";
  endDate = "";
  ngOnInit() {
    const today = /* @__PURE__ */ new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    this.endDate = today.toISOString().split("T")[0];
    this.startDate = thirtyDaysAgo.toISOString().split("T")[0];
    this.loadReport();
  }
  loadReport() {
    this.isLoading.set(true);
    let params = new HttpParams();
    if (this.startDate)
      params = params.set("startDate", this.startDate);
    if (this.endDate)
      params = params.set("endDate", this.endDate);
    this.http.get(`${environment.apiUrl}/reports/summary`, { params }).subscribe({
      next: (res) => {
        const data = res.data;
        this.report.set({
          totalTickets: data.summary?.totalTickets || 0,
          byStatus: data.byStatus || [],
          byCategory: data.byCategory || [],
          byTechnician: [],
          dailyTrend: data.dailyTrend || []
        });
        this.loadTechnicianData();
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.report.set({
          totalTickets: 150,
          byStatus: [
            { status: "new", count: 25 },
            { status: "in_progress", count: 40 },
            { status: "done", count: 80 },
            { status: "cancel", count: 5 }
          ],
          byCategory: [
            { categoryId: 1, categoryName: "IT", count: 60 },
            { categoryId: 2, categoryName: "\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23", count: 50 },
            { categoryId: 3, categoryName: "\u0E2D\u0E32\u0E04\u0E32\u0E23", count: 40 }
          ],
          byTechnician: [
            { technicianId: 1, technicianName: "\u0E2A\u0E21\u0E0A\u0E32\u0E22", count: 45 },
            { technicianId: 2, technicianName: "\u0E2A\u0E21\u0E2B\u0E0D\u0E34\u0E07", count: 38 },
            { technicianId: 3, technicianName: "\u0E2A\u0E21\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C", count: 42 }
          ],
          dailyTrend: this.generateMockTrend()
        });
      }
    });
  }
  generateMockTrend() {
    const trend = [];
    const today = /* @__PURE__ */ new Date();
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      trend.push({
        date: date.toISOString().split("T")[0],
        count: Math.floor(Math.random() * 15) + 1
      });
    }
    return trend;
  }
  getPercent(count) {
    const total = this.report()?.totalTickets || 1;
    return count / total * 100;
  }
  getBarHeight(count) {
    const max = Math.max(...this.report()?.dailyTrend.map((d) => d.count) || [1]);
    return count / max * 100;
  }
  getStatusColor(status) {
    const colorMap = {
      "new": "text-info",
      "in_progress": "text-warning",
      "done": "text-success",
      "cancel": "text-secondary"
    };
    return colorMap[status] || "text-secondary";
  }
  getStatusText(status) {
    const textMap = {
      "new": "\u0E43\u0E2B\u0E21\u0E48",
      "in_progress": "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23",
      "done": "\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19",
      "cancel": "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01"
    };
    return textMap[status] || status;
  }
  loadTechnicianData() {
    let params = new HttpParams();
    if (this.startDate)
      params = params.set("startDate", this.startDate);
    if (this.endDate)
      params = params.set("endDate", this.endDate);
    this.http.get(`${environment.apiUrl}/reports/technician-performance`, { params }).subscribe({
      next: (res) => {
        if (this.report() && res.data) {
          this.report.set(__spreadProps(__spreadValues({}, this.report()), {
            byTechnician: res.data.map((t) => ({
              technicianId: t.technicianId,
              technicianName: t.technicianName,
              count: t.totalAssigned || 0
            }))
          }));
        }
      }
    });
  }
  exportExcel() {
    if (!this.report()) {
      alert("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A export");
      return;
    }
    const report = this.report();
    let csv = "\uFEFF";
    csv += "\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E2A\u0E16\u0E34\u0E15\u0E34 Ticket\n";
    csv += `\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48: ${this.startDate} \u0E16\u0E36\u0E07 ${this.endDate}

`;
    csv += "\u0E2A\u0E23\u0E38\u0E1B\u0E23\u0E27\u0E21\n";
    csv += `Ticket \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14,${report.totalTickets}

`;
    csv += "\u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E2A\u0E16\u0E32\u0E19\u0E30\n";
    csv += "\u0E2A\u0E16\u0E32\u0E19\u0E30,\u0E08\u0E33\u0E19\u0E27\u0E19\n";
    report.byStatus.forEach((s) => {
      csv += `${this.getStatusText(s.status)},${s.count}
`;
    });
    csv += "\n";
    csv += "\u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\n";
    csv += "\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17,\u0E08\u0E33\u0E19\u0E27\u0E19\n";
    report.byCategory.forEach((c) => {
      csv += `${c.categoryName},${c.count}
`;
    });
    csv += "\n";
    csv += "\u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A\n";
    csv += "\u0E0A\u0E37\u0E48\u0E2D,\u0E08\u0E33\u0E19\u0E27\u0E19\n";
    report.byTechnician.forEach((t) => {
      csv += `${t.technicianName},${t.count}
`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `report_${this.startDate}_${this.endDate}.csv`;
    link.click();
  }
  static \u0275fac = function ReportSummaryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReportSummaryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportSummaryComponent, selectors: [["app-report-summary"]], decls: 33, vars: 3, consts: [[1, "page-container"], [1, "page-header"], [1, "header-left"], [1, "header-icon"], [1, "bi", "bi-bar-chart-fill"], [1, "header-text"], [1, "filter-card"], [1, "filter-row"], [1, "filter-group"], ["type", "date", 3, "ngModelChange", "ngModel"], [1, "filter-divider"], [1, "filter-actions"], [1, "btn-search", 3, "click"], [1, "bi", "bi-search"], [1, "hide-mobile"], [1, "btn-export", 3, "click"], [1, "bi", "bi-file-excel"], [1, "stats-grid"], [1, "stat-card", "stat-total"], [1, "stat-icon"], [1, "bi", "bi-ticket-detailed"], [1, "stat-content"], [1, "stat-value"], [1, "stat-label"], [1, "stat-card"], [1, "charts-grid"], [1, "chart-card"], [1, "card-header"], [1, "bi", "bi-pie-chart", "me-2"], [1, "card-body"], [1, "progress-item"], [1, "empty-state"], [1, "bi", "bi-people", "me-2"], [1, "trend-card"], [1, "bi", "bi-graph-up", "me-2"], [1, "chart-container"], [1, "chart-bars"], [1, "chart-bar", 3, "height", "title"], [1, "chart-labels"], [1, "bi", "bi-plus-circle"], [1, "bi", "bi-arrow-repeat"], [1, "bi", "bi-check-circle"], [1, "bi", "bi-x-circle"], [1, "bi", "bi-circle"], [1, "progress-header"], [1, "progress-label"], [1, "progress-value"], [1, "progress-bar-container"], [1, "progress-bar-fill"], [1, "progress-percent"], [1, "bi", "bi-inbox"], [1, "progress-bar-container", "green"], [1, "chart-bar", 3, "title"], [1, "bar-value"]], template: function ReportSummaryComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "h1");
      \u0275\u0275text(7, "\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E2A\u0E16\u0E34\u0E15\u0E34");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "\u0E14\u0E39\u0E2A\u0E16\u0E34\u0E15\u0E34\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "label");
      \u0275\u0275text(14, "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function ReportSummaryComponent_Template_input_ngModelChange_15_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.startDate, $event) || (ctx.startDate = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "span", 10);
      \u0275\u0275text(17, "\u0E16\u0E36\u0E07");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 8)(19, "label");
      \u0275\u0275text(20, "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function ReportSummaryComponent_Template_input_ngModelChange_21_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.endDate, $event) || (ctx.endDate = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 11)(23, "button", 12);
      \u0275\u0275listener("click", function ReportSummaryComponent_Template_button_click_23_listener() {
        return ctx.loadReport();
      });
      \u0275\u0275element(24, "i", 13);
      \u0275\u0275elementStart(25, "span", 14);
      \u0275\u0275text(26, "\u0E04\u0E49\u0E19\u0E2B\u0E32");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "button", 15);
      \u0275\u0275listener("click", function ReportSummaryComponent_Template_button_click_27_listener() {
        return ctx.exportExcel();
      });
      \u0275\u0275element(28, "i", 16);
      \u0275\u0275elementStart(29, "span", 14);
      \u0275\u0275text(30, "Export Excel");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(31, ReportSummaryComponent_Conditional_31_Template, 1, 0, "app-loading-spinner")(32, ReportSummaryComponent_Conditional_32_Template, 43, 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(15);
      \u0275\u0275twoWayProperty("ngModel", ctx.startDate);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.endDate);
      \u0275\u0275advance(10);
      \u0275\u0275conditional(ctx.isLoading() ? 31 : ctx.report() ? 32 : -1);
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, LoadingSpinnerComponent, DatePipe, DecimalPipe], styles: ['\n\n.page-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.header-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.header-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 600;\n}\n.header-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.filter-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.filter-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.filter-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.filter-divider[_ngcontent-%COMP%] {\n  color: #64748b;\n  padding-bottom: 0.625rem;\n}\n.filter-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  margin-left: auto;\n}\n.btn-search[_ngcontent-%COMP%], \n.btn-export[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.625rem 1.25rem;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  font-size: 0.9rem;\n}\n.btn-search[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n}\n.btn-export[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.stat-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n}\n.stat-total[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.1);\n  color: #4f46e5;\n}\n.stat-card[data-status=new][_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(6, 182, 212, 0.1);\n  color: #06b6d4;\n}\n.stat-card[data-status=in_progress][_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.stat-card[data-status=done][_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.stat-card[data-status=cancel][_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.1);\n  color: #94a3b8;\n}\n.stat-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 600;\n  line-height: 1;\n}\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.charts-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.chart-card[_ngcontent-%COMP%], \n.trend-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.card-header[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.progress-item[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto;\n  gap: 0.5rem;\n  align-items: center;\n  margin-bottom: 1rem;\n}\n.progress-item[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.progress-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  grid-column: 1/-1;\n}\n.progress-label[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.progress-value[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.progress-bar-container[_ngcontent-%COMP%] {\n  height: 8px;\n  background: #e2e8f0;\n  border-radius: 4px;\n  overflow: hidden;\n}\n.progress-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 4px;\n  transition: width 0.5s ease;\n}\n.progress-bar-container.green[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      #34d399);\n}\n.progress-percent[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n  text-align: right;\n  min-width: 40px;\n}\n.chart-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.chart-bars[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: 2px;\n  height: 200px;\n}\n.chart-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  background:\n    linear-gradient(\n      180deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 4px 4px 0 0;\n  min-height: 20px;\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 0.2s;\n}\n.chart-bar[_ngcontent-%COMP%]:hover {\n  transform: scaleY(1.05);\n  transform-origin: bottom;\n}\n.bar-value[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: #fff;\n  padding-top: 4px;\n  font-weight: 500;\n}\n.chart-labels[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 0 4px;\n}\n.chart-labels[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 2rem;\n  color: #94a3b8;\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n.hide-mobile[_ngcontent-%COMP%] {\n  display: inline;\n}\n@media (max-width: 1024px) {\n  .charts-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .page-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .page-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1rem;\n  }\n  .filter-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filter-actions[_ngcontent-%COMP%] {\n    margin-left: 0;\n    width: 100%;\n  }\n  .filter-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n  }\n  .filter-divider[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hide-mobile[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .stat-card[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .stat-value[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n/*# sourceMappingURL=report-summary.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportSummaryComponent, [{
    type: Component,
    args: [{ selector: "app-report-summary", standalone: true, imports: [FormsModule, LoadingSpinnerComponent, DatePipe, DecimalPipe], template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <div class="header-icon">
            <i class="bi bi-bar-chart-fill"></i>
          </div>
          <div class="header-text">
            <h1>\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E2A\u0E16\u0E34\u0E15\u0E34</h1>
            <p>\u0E14\u0E39\u0E2A\u0E16\u0E34\u0E15\u0E34\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</p>
          </div>
        </div>
      </div>

      <!-- Filter Card -->
      <div class="filter-card">
        <div class="filter-row">
          <div class="filter-group">
            <label>\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19</label>
            <input 
              type="date" 
              [(ngModel)]="startDate"
            >
          </div>
          <span class="filter-divider">\u0E16\u0E36\u0E07</span>
          <div class="filter-group">
            <label>\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14</label>
            <input 
              type="date" 
              [(ngModel)]="endDate"
            >
          </div>
          <div class="filter-actions">
            <button class="btn-search" (click)="loadReport()">
              <i class="bi bi-search"></i>
              <span class="hide-mobile">\u0E04\u0E49\u0E19\u0E2B\u0E32</span>
            </button>
            <button class="btn-export" (click)="exportExcel()">
              <i class="bi bi-file-excel"></i>
              <span class="hide-mobile">Export Excel</span>
            </button>
          </div>
        </div>
      </div>

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else if (report()) {
        <!-- Stats Grid -->
        <div class="stats-grid">
          <div class="stat-card stat-total">
            <div class="stat-icon">
              <i class="bi bi-ticket-detailed"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ report()!.totalTickets }}</span>
              <span class="stat-label">Ticket \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</span>
            </div>
          </div>
          @for (stat of report()!.byStatus; track stat.status) {
            <div class="stat-card" [attr.data-status]="stat.status">
              <div class="stat-icon">
                @switch (stat.status) {
                  @case ('new') { <i class="bi bi-plus-circle"></i> }
                  @case ('in_progress') { <i class="bi bi-arrow-repeat"></i> }
                  @case ('done') { <i class="bi bi-check-circle"></i> }
                  @case ('cancel') { <i class="bi bi-x-circle"></i> }
                  @default { <i class="bi bi-circle"></i> }
                }
              </div>
              <div class="stat-content">
                <span class="stat-value">{{ stat.count }}</span>
                <span class="stat-label">{{ getStatusText(stat.status) }}</span>
              </div>
            </div>
          }
        </div>

        <!-- Charts Section -->
        <div class="charts-grid">
          <!-- By Category -->
          <div class="chart-card">
            <div class="card-header">
              <h3>
                <i class="bi bi-pie-chart me-2"></i>
                \u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17
              </h3>
            </div>
            <div class="card-body">
              @for (cat of report()!.byCategory; track cat.categoryId) {
                <div class="progress-item">
                  <div class="progress-header">
                    <span class="progress-label">{{ cat.categoryName }}</span>
                    <span class="progress-value">{{ cat.count }}</span>
                  </div>
                  <div class="progress-bar-container">
                    <div 
                      class="progress-bar-fill"
                      [style.width.%]="getPercent(cat.count)"
                    ></div>
                  </div>
                  <span class="progress-percent">{{ getPercent(cat.count) | number:'1.0-0' }}%</span>
                </div>
              } @empty {
                <div class="empty-state">
                  <i class="bi bi-inbox"></i>
                  <p>\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25</p>
                </div>
              }
            </div>
          </div>

          <!-- By Technician -->
          <div class="chart-card">
            <div class="card-header">
              <h3>
                <i class="bi bi-people me-2"></i>
                \u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A
              </h3>
            </div>
            <div class="card-body">
              @for (tech of report()!.byTechnician; track tech.technicianId) {
                <div class="progress-item">
                  <div class="progress-header">
                    <span class="progress-label">{{ tech.technicianName }}</span>
                    <span class="progress-value">{{ tech.count }}</span>
                  </div>
                  <div class="progress-bar-container green">
                    <div 
                      class="progress-bar-fill"
                      [style.width.%]="getPercent(tech.count)"
                    ></div>
                  </div>
                  <span class="progress-percent">{{ getPercent(tech.count) | number:'1.0-0' }}%</span>
                </div>
              } @empty {
                <div class="empty-state">
                  <i class="bi bi-inbox"></i>
                  <p>\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25</p>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Daily Trend -->
        <div class="trend-card">
          <div class="card-header">
            <h3>
              <i class="bi bi-graph-up me-2"></i>
              \u0E41\u0E19\u0E27\u0E42\u0E19\u0E49\u0E21\u0E23\u0E32\u0E22\u0E27\u0E31\u0E19
            </h3>
          </div>
          <div class="card-body">
            <div class="chart-container">
              <div class="chart-bars">
                @for (day of report()!.dailyTrend; track day.date) {
                  <div 
                    class="chart-bar"
                    [style.height.%]="getBarHeight(day.count)"
                    [title]="day.date + ': ' + day.count + ' tickets'"
                  >
                    <span class="bar-value">{{ day.count }}</span>
                  </div>
                }
              </div>
              <div class="chart-labels">
                @for (day of report()!.dailyTrend; track day.date; let i = $index) {
                  @if (i % 3 === 0 || i === report()!.dailyTrend.length - 1) {
                    <span>{{ day.date | date:'dd/MM' }}</span>
                  }
                }
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `, styles: ['/* angular:styles/component:scss;a7608170591b3b501cc2a1606c265ac2a55b2312129b59ab6aeb55bcee35ba78;E:/program/New folder/ticket-system/frontend/src/app/features/reports/report-summary/report-summary.component.ts */\n.page-container {\n  padding: 1.5rem;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.header-icon {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.header-text h1 {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 600;\n}\n.header-text p {\n  margin: 0;\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.filter-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.filter-row {\n  display: flex;\n  align-items: flex-end;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.filter-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.filter-group label {\n  font-size: 0.8rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.filter-group input {\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.filter-divider {\n  color: #64748b;\n  padding-bottom: 0.625rem;\n}\n.filter-actions {\n  display: flex;\n  gap: 0.5rem;\n  margin-left: auto;\n}\n.btn-search,\n.btn-export {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.625rem 1.25rem;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  font-size: 0.9rem;\n}\n.btn-search {\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n}\n.btn-export {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.stat-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.stat-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n}\n.stat-total .stat-icon {\n  background: rgba(79, 70, 229, 0.1);\n  color: #4f46e5;\n}\n.stat-card[data-status=new] .stat-icon {\n  background: rgba(6, 182, 212, 0.1);\n  color: #06b6d4;\n}\n.stat-card[data-status=in_progress] .stat-icon {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.stat-card[data-status=done] .stat-icon {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.stat-card[data-status=cancel] .stat-icon {\n  background: rgba(148, 163, 184, 0.1);\n  color: #94a3b8;\n}\n.stat-content {\n  display: flex;\n  flex-direction: column;\n}\n.stat-value {\n  font-size: 1.75rem;\n  font-weight: 600;\n  line-height: 1;\n}\n.stat-label {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.charts-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.chart-card,\n.trend-card {\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.card-header {\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n}\n.card-body {\n  padding: 1.25rem;\n}\n.progress-item {\n  display: grid;\n  grid-template-columns: 1fr auto;\n  gap: 0.5rem;\n  align-items: center;\n  margin-bottom: 1rem;\n}\n.progress-item:last-child {\n  margin-bottom: 0;\n}\n.progress-header {\n  display: flex;\n  justify-content: space-between;\n  grid-column: 1/-1;\n}\n.progress-label {\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.progress-value {\n  font-size: 0.9rem;\n  color: #64748b;\n}\n.progress-bar-container {\n  height: 8px;\n  background: #e2e8f0;\n  border-radius: 4px;\n  overflow: hidden;\n}\n.progress-bar-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 4px;\n  transition: width 0.5s ease;\n}\n.progress-bar-container.green .progress-bar-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      #34d399);\n}\n.progress-percent {\n  font-size: 0.8rem;\n  color: #64748b;\n  text-align: right;\n  min-width: 40px;\n}\n.chart-container {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.chart-bars {\n  display: flex;\n  align-items: flex-end;\n  gap: 2px;\n  height: 200px;\n}\n.chart-bar {\n  flex: 1;\n  background:\n    linear-gradient(\n      180deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 4px 4px 0 0;\n  min-height: 20px;\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 0.2s;\n}\n.chart-bar:hover {\n  transform: scaleY(1.05);\n  transform-origin: bottom;\n}\n.bar-value {\n  font-size: 0.65rem;\n  color: #fff;\n  padding-top: 4px;\n  font-weight: 500;\n}\n.chart-labels {\n  display: flex;\n  justify-content: space-between;\n  padding: 0 4px;\n}\n.chart-labels span {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.empty-state {\n  text-align: center;\n  padding: 2rem;\n  color: #94a3b8;\n}\n.empty-state i {\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n.hide-mobile {\n  display: inline;\n}\n@media (max-width: 1024px) {\n  .charts-grid {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .page-container {\n    padding: 1rem;\n  }\n  .page-header {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1rem;\n  }\n  .filter-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filter-actions {\n    margin-left: 0;\n    width: 100%;\n  }\n  .filter-actions button {\n    flex: 1;\n    justify-content: center;\n  }\n  .filter-divider {\n    display: none;\n  }\n  .hide-mobile {\n    display: none;\n  }\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .stat-card {\n    padding: 1rem;\n  }\n  .stat-value {\n    font-size: 1.5rem;\n  }\n}\n/*# sourceMappingURL=report-summary.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportSummaryComponent, { className: "ReportSummaryComponent", filePath: "src/app/features/reports/report-summary/report-summary.component.ts", lineNumber: 593 });
})();
export {
  ReportSummaryComponent
};
//# sourceMappingURL=chunk-IOEBOJQ3.js.map
