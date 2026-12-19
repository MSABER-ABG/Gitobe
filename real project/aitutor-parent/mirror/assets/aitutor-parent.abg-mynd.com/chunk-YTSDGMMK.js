import {
  Injectable,
  jspdf_es_min_default,
  setClassMetadata,
  utils,
  writeFileSync,
  ɵɵdefineInjectable
} from "./chunk-SQ427LGM.js";
import {
  require_html2canvas
} from "./chunk-QOSSVT2U.js";
import {
  __async,
  __toESM
} from "./chunk-SNAWSAZB.js";

// node_modules/@ace/ace/fesm2022/ace-ace-export.service-B9cZvx7D.mjs
var import_html2canvas = __toESM(require_html2canvas(), 1);
var ExportService = class _ExportService {
  // Constants
  DEFAULT_SHEET_NAME = "Report";
  DEFAULT_ORIENTATION = "landscape";
  PDF_MARGIN = 10;
  PDF_FONT_SIZE = 10;
  PDF_TITLE_FONT_SIZE = 16;
  PDF_SUBTITLE_FONT_SIZE = 12;
  DATE_FORMAT_OPTIONS = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  };
  constructor() {
  }
  /**
   * Export data to Excel (.xlsx) format
   */
  exportToExcel(data, filename, options) {
    try {
      const sheetName = options?.sheetName || this.DEFAULT_SHEET_NAME;
      const worksheet = utils.json_to_sheet(data);
      const workbook = utils.book_new();
      utils.book_append_sheet(workbook, worksheet, sheetName);
      workbook.Props = {
        Title: options?.title || "SLA Report",
        Subject: "SLA Management Report",
        Author: "SLA Management System",
        CreatedDate: /* @__PURE__ */ new Date()
      };
      const excelFileName = this.ensureFileExtension(filename, "xlsx");
      writeFileSync(workbook, excelFileName);
      console.log(`Excel file exported successfully: ${excelFileName}`);
    } catch (error) {
      console.error("Error exporting to Excel:", error);
      throw new Error("Failed to export data to Excel. Please try again.");
    }
  }
  /**
   * Export data to CSV format
   */
  exportToCsv(data, filename, options) {
    try {
      const worksheet = utils.json_to_sheet(data);
      const csv = utils.sheet_to_csv(worksheet);
      const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
      });
      const csvFileName = this.ensureFileExtension(filename, "csv");
      this.downloadBlob(blob, csvFileName);
      console.log(`CSV file exported successfully: ${csvFileName}`);
    } catch (error) {
      console.error("Error exporting to CSV:", error);
      throw new Error("Failed to export data to CSV. Please try again.");
    }
  }
  /**
   * Export data to PDF format
   */
  exportToPdf(data, filename, options) {
    try {
      const orientation = options?.orientation || this.DEFAULT_ORIENTATION;
      const doc = new jspdf_es_min_default({
        orientation,
        unit: "mm",
        format: "a4"
      });
      if (options?.title) {
        doc.setFontSize(this.PDF_TITLE_FONT_SIZE);
        doc.text(options.title, this.PDF_MARGIN, this.PDF_MARGIN + 10);
      }
      if (options?.subtitle) {
        doc.setFontSize(this.PDF_SUBTITLE_FONT_SIZE);
        doc.text(options.subtitle, this.PDF_MARGIN, this.PDF_MARGIN + 20);
      }
      const timestamp = (/* @__PURE__ */ new Date()).toLocaleString("en-US", this.DATE_FORMAT_OPTIONS);
      doc.setFontSize(this.PDF_FONT_SIZE);
      doc.text(`Generated: ${timestamp}`, this.PDF_MARGIN, this.PDF_MARGIN + 30);
      if (data && data.length > 0) {
        const headers = Object.keys(data[0]);
        const rows = data.map((item) => headers.map((header) => item[header]));
        let yPosition = this.PDF_MARGIN + 40;
        doc.setFontSize(this.PDF_FONT_SIZE);
        doc.text(headers.join(" | "), this.PDF_MARGIN, yPosition);
        yPosition += 10;
        const maxRows = 30;
        rows.slice(0, maxRows).forEach((row) => {
          const rowText = row.map((cell) => String(cell || "")).join(" | ");
          doc.text(rowText, this.PDF_MARGIN, yPosition);
          yPosition += 7;
        });
        if (rows.length > maxRows) {
          doc.text(`... and ${rows.length - maxRows} more rows`, this.PDF_MARGIN, yPosition);
        }
      }
      const pdfFileName = this.ensureFileExtension(filename, "pdf");
      doc.save(pdfFileName);
      console.log(`PDF file exported successfully: ${pdfFileName}`);
    } catch (error) {
      console.error("Error exporting to PDF:", error);
      throw new Error("Failed to export data to PDF. Please try again.");
    }
  }
  /**
   * Export chart as image
   */
  exportChartToImage(chartElement, filename) {
    return __async(this, null, function* () {
      try {
        const canvas = yield (0, import_html2canvas.default)(chartElement, {
          backgroundColor: "#ffffff",
          scale: 2
          // Higher quality
        });
        canvas.toBlob((blob) => {
          if (blob) {
            const imageFileName = this.ensureFileExtension(filename, "png");
            this.downloadBlob(blob, imageFileName);
            console.log(`Chart image exported successfully: ${imageFileName}`);
          }
        });
      } catch (error) {
        console.error("Error exporting chart to image:", error);
        throw new Error("Failed to export chart as image. Please try again.");
      }
    });
  }
  /**
   * Export multiple sheets to Excel
   */
  exportMultiSheetExcel(sheets, filename, options) {
    try {
      const workbook = utils.book_new();
      sheets.forEach((sheet) => {
        const worksheet = utils.json_to_sheet(sheet.data);
        utils.book_append_sheet(workbook, worksheet, sheet.name);
      });
      workbook.Props = {
        Title: options?.title || "SLA Report",
        Subject: "SLA Management Report",
        Author: "SLA Management System",
        CreatedDate: /* @__PURE__ */ new Date()
      };
      const excelFileName = this.ensureFileExtension(filename, "xlsx");
      writeFileSync(workbook, excelFileName);
      console.log(`Multi-sheet Excel file exported successfully: ${excelFileName}`);
    } catch (error) {
      console.error("Error exporting multi-sheet Excel:", error);
      throw new Error("Failed to export data to Excel. Please try again.");
    }
  }
  /**
   * Format data for export (convert dates, numbers, etc.)
   */
  formatDataForExport(data) {
    return data.map((item) => {
      const formattedItem = {};
      Object.keys(item).forEach((key) => {
        const value = item[key];
        if (value instanceof Date) {
          formattedItem[key] = value.toLocaleString("en-US", this.DATE_FORMAT_OPTIONS);
        } else if (typeof value === "number") {
          formattedItem[key] = this.formatNumber(value);
        } else {
          formattedItem[key] = value;
        }
      });
      return formattedItem;
    });
  }
  /**
   * Format number with appropriate precision
   */
  formatNumber(value) {
    if (value >= 0 && value <= 100 && value % 1 !== 0) {
      return value.toFixed(2) + "%";
    } else if (value >= 1e3) {
      return value.toLocaleString("en-US");
    } else {
      return value.toString();
    }
  }
  /**
   * Ensure filename has correct extension
   */
  ensureFileExtension(filename, extension) {
    const ext = `.${extension}`;
    return filename.endsWith(ext) ? filename : `${filename}${ext}`;
  }
  /**
   * Download blob as file
   */
  downloadBlob(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
  static \u0275fac = function ExportService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExportService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _ExportService,
    factory: _ExportService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  ExportService
};
//# sourceMappingURL=chunk-YTSDGMMK.js.map
