"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[38506], { 14156: (e, t, l) => {
  l.d(t, { C: () => i, L: () => r });
  var a = l(78773), n = l(79211), o = l(78370);
  let r = (e2, t2) => t2 ? "".concat(e2, "_").concat(t2) : e2, i = () => {
    let { publicWebApiClient: e2 } = (0, o.p)(), t2 = (0, n.e)(), l2 = async (t3) => {
      await e2.post("/api/v1/visitors/redis", { feature: t3.feature, value: t3.value });
    };
    return (0, a.useMutation)({ mutationFn: l2, onError: (e3) => {
      t2.pushError(e3, { type: "HttpError", context: { errorName: "useSubmitVisitorInput" } });
    } });
  };
}, 18818: (e, t, l) => {
  l.d(t, { f: () => o });
  let a = { "application/pdf": "PDF", "text/markdown": "MD", "text/csv": "CSV", "application/msword": "DOC", "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX", "application/vnd.ms-excel": "XLS", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX", "application/vnd.ms-powerpoint": "PPT", "application/vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX", "image/*": "image" }, n = (e2) => {
    let t2 = e2.trim().toLowerCase(), l2 = a[t2];
    if (l2) return l2;
    if (t2.startsWith(".")) return t2.slice(1).toUpperCase();
    if (t2.includes("/")) {
      let [e3 = "", l3 = ""] = t2.split("/");
      return "*" === l3 ? e3 : l3.toUpperCase();
    }
    return t2.toUpperCase();
  }, o = (e2) => {
    let t2 = [...new Set(e2.map(n))];
    return t2.length <= 1 ? t2.join("") : 2 === t2.length ? "".concat(t2[0], " or ").concat(t2[1]) : "".concat(t2.slice(0, -1).join(", "), ", or ").concat(t2[t2.length - 1]);
  };
}, 25077: (e, t, l) => {
  l.d(t, { nu: () => i });
  var a = l(11445), n = l(78370);
  let o = a.z.object({ uploadId: a.z.string(), url: a.z.string(), key: a.z.string().optional() }), r = a.z.object({ fileExtractionDetails: a.z.array(a.z.object({ status: a.z.boolean(), message: a.z.string(), userCitationId: a.z.number().optional().default(-1), tokenCount: a.z.number(), fileId: a.z.string() })) }), i = () => {
    let { webApiClient: e2, publicWebApiClient: t2 } = (0, n.p)();
    return { requestForS3Upload: async (l2) => {
      let a2 = l2.isPublic ? t2 : e2, n2 = await a2.put("/api/aws/request-upload", l2);
      return o.parse(n2);
    }, extractS3FileContent: async (t3, l2) => {
      let a2 = await e2.post("/api/v1/text-extraction", { fileUploadDetails: t3, feature: l2 });
      return r.parse(a2);
    } };
  };
}, 38506: (e, t, l) => {
  l.d(t, { o: () => E, v: () => F });
  var a = l(80263), n = l(80009), o = l(37033), r = l(29117), i = l(30918), u = l(9628), s = l(87428), c = l(14156), d = l(25077), p = l(40744), m = l(66381), f = l(45469), y = l(89301), I = l(53239), v = l(78407), g = l(55151);
  let C = (0, I.createContext)(null), E = (e2) => {
    let { children: t2, feature: l2, maxFileSize: E2, maxTotalFileSize: F2, maxFiles: h = 1, documentId: T, isPublic: w = false, onUploadSuccess: S, allowedFileTypes: b, onUploadComplete: A, onUploadStart: R, onFileUploadSuccess: k, maxFilesReachedMessage: x, errorsAsInline: P = false } = e2, U = (0, I.useRef)(l2), D = (0, I.useRef)(P);
    D.current = P;
    let O = (0, I.useRef)(false), _ = (0, I.useRef)(k), z = (0, I.useRef)(S), M = (0, I.useRef)(null), N = (0, I.useRef)([]), { showToast: L } = (0, v._)(), [H, B] = (0, I.useState)(void 0), { trackCommonEvent: j } = (0, p._)(), X = (0, s.LX)(m.A9.Enum.WRITE), { mutateAsync: K } = (0, c.C)(), q = (0, I.useCallback)((e3) => {
      D.current && void 0 === e3 || B(e3);
    }, []), G = (0, I.useCallback)((e3, t3, l3, a2) => {
      let n2 = { Success: e3, message: t3, requestId: l3, feature: U.current, fileSizeInBytes: a2 };
      j(e3 ? { type: "file-upload", ...n2 } : { type: "file-upload-failed", ...n2 }), e3 || console.error("File upload failed: ".concat(t3, " (Request ID: ").concat(l3, ")"));
    }, [j]), W = (0, I.useMemo)(() => new o.A({ autoProceed: true, restrictions: { maxTotalFileSize: F2, maxFileSize: E2, maxNumberOfFiles: null, allowedFileTypes: b }, onBeforeFileAdded: (e3, t3) => {
      let l3 = J.current.maxFiles;
      if (Object.keys(t3).length >= l3) {
        let e4 = new r.B4("Too many files");
        throw e4.isTooManyFiles = true, e4;
      }
    } }), []), Y = (0, I.useRef)(null), J = (0, I.useRef)({ maxFiles: h, maxTotalFileSize: F2, maxFileSize: E2, allowedFileTypes: b, maxFilesReachedMessage: x });
    (0, I.useEffect)(() => {
      J.current = { maxFiles: h, maxTotalFileSize: F2, maxFileSize: E2, allowedFileTypes: b, maxFilesReachedMessage: x }, W.setOptions({ restrictions: { maxTotalFileSize: F2, maxFileSize: E2, maxNumberOfFiles: null, allowedFileTypes: b } });
    }, [W, F2, E2, h, b, x]);
    let { requestForS3Upload: V, extractS3FileContent: Q } = (0, d.nu)(), Z = (0, i.A)(W, (e3) => {
      var t3;
      return null != (t3 = e3.files) ? t3 : {};
    }), $ = (0, I.useCallback)(() => W.getFiles(), [W]), ee = (0, I.useCallback)((e3) => {
      W.removeFile(e3), D.current && B(void 0);
    }, [W]), et = (0, I.useCallback)(() => {
      if (Z) {
        let e3 = Object.values(Z).map((e4) => e4.id);
        W.removeFiles(e3);
      }
    }, [Z, W]), el = (0, I.useCallback)((e3, t3, l3) => {
      ee(e3), G(false, t3 || "Upload failed", e3);
      let a2 = null != l3 ? l3 : "Something went wrong during the upload. Please try again.";
      if (D.current) return void B(a2);
      L({ title: a2, color: "danger" });
    }, [ee, L, G]), ea = (0, I.useMemo)(() => Object.values(Z).some((e3) => !e3.meta.citationInfo || true === e3.meta.processing || 100 !== e3.progress.percentage), [Z]), en = (0, I.useMemo)(() => Object.values(Z).map((e3) => e3.meta.citationInfo).filter((e3) => e3), [Z]), eo = (0, I.useCallback)((e3) => {
      try {
        if (W.getFiles().find((t4) => t4.name === e3.name)) return void console.warn("File with name ".concat(e3.name, " already exists, skipping"));
        let t3 = W.addFile(e3);
        return U.current === m.A9.Enum.WRITE && W.setFileState(t3, { progress: { uploadComplete: true, uploadStarted: Date.now(), bytesUploaded: 0, bytesTotal: 0, percentage: 100 } }), t3;
      } catch (l3) {
        if (l3 instanceof r.B4) return;
        let t3 = U.current === m.A9.Enum.WRITE ? "attach" : "upload";
        console.error("Failed to ".concat(t3, " file:"), l3), null == L || L({ title: "Failed to ".concat(t3, " file"), description: "Could not ".concat(t3, " ").concat(e3.name), color: "danger" });
        return;
      }
    }, [W, L]), er = (0, I.useCallback)((e3, t3) => {
      W.setFileMeta(e3, t3);
    }, [W]), ei = (0, I.useCallback)(async (e3) => {
      let t3 = [], l3 = [], a2 = [], n2 = 1;
      for (let s2 of e3) try {
        var o2, r2, i2, u2;
        if (W.getFiles().find((e5) => {
          var t4;
          return (null == (t4 = e5.meta) ? void 0 : t4.uploadId) === s2.uploadId;
        })) {
          a2.push({ name: s2.name, uploadId: s2.uploadId });
          continue;
        }
        let e4 = s2.name.includes("full_text") ? s2.name.replace("full_text", "document".concat(n2)) : s2.name, c2 = W.addFile({ name: e4, type: s2.type, data: new File([new Blob([""], { type: s2.type })], e4, { type: s2.type }), meta: { name: s2.name, type: s2.type, isRecentFile: true, uploadId: s2.uploadId, parentItemId: null != (o2 = s2.parentItemId) ? o2 : null, resourceType: null != (r2 = s2.resourceType) ? r2 : "LIBRARY", processing: false, citationInfo: { s3FileId: s2.uploadId, citationId: null, resourceType: "LIBRARY", parentItemId: null != (i2 = s2.parentItemId) ? i2 : null, fileName: s2.name, fileType: s2.type } } });
        c2 && (W.setFileState(c2, { progress: { uploadComplete: true, uploadStarted: Date.now(), bytesUploaded: 0, bytesTotal: 0, percentage: 100 } }), t3.push(s2.uploadId), l3.push({ uploadId: s2.uploadId, fileName: s2.name, fileType: s2.type, resourceType: "LIBRARY", parentItemId: null != (u2 = s2.parentItemId) ? u2 : null }), n2++);
      } catch (e4) {
        null == L || L({ title: "Failed to attach file from library", color: "danger" });
      }
      a2.length > 0 && (null == L || L({ title: 1 === a2.length ? "".concat(a2[0].name, " is already attached") : "".concat(a2.length, " files are already attached"), color: "warning" })), t3.length > 0 && await (null == A ? void 0 : A({ uploadIds: t3, files: l3 }));
    }, [W, L, A]), eu = (0, I.useCallback)(() => {
      B(void 0);
    }, []);
    (0, I.useEffect)(() => {
      U.current = l2;
    }, [l2]), (0, I.useEffect)(() => {
      _.current = k;
    }, [k]), (0, I.useEffect)(() => {
      z.current = S;
    }, [S]), (0, I.useEffect)(() => (W.use(n.A, { getUploadParameters: async (e3) => {
      var t3, l3, a2, n2, o2;
      let r2;
      null == R || R();
      let i2 = Date.now();
      try {
        r2 = await V({ fileName: null != (t3 = e3.name) ? t3 : "unknown", feature: U.current, fileSize: null != (l3 = e3.size) ? l3 : void 0, documentId: T, isPublic: w });
      } catch (t4) {
        let e4 = "number" == typeof (null == t4 || null == (a2 = t4.response) ? void 0 : a2.status) ? "status ".concat(t4.response.status) : (null == t4 ? void 0 : t4.name) === "ZodError" ? "response failed schema validation" : "no HTTP response";
        throw console.error("request-upload failed: ".concat(null != (n2 = null == t4 ? void 0 : t4.name) ? n2 : "Error", " | ").concat(e4, " | after ").concat(Date.now() - i2, "ms | feature ").concat(U.current, " | ").concat(null != (o2 = null == t4 ? void 0 : t4.message) ? o2 : "").slice(0, 500)), t4;
      }
      return W.setFileMeta(e3.id, { uploadId: r2.uploadId, key: r2.key, fileUploadUrl: r2.url }), { method: "PUT", url: r2.url, fields: {}, headers: { "Content-Type": e3.type || "application/octet-stream" } };
    } }), W.on("upload-error", (e3, t3, l3) => {
      if (e3) {
        var a2, n2, o2;
        let r2 = W.getFile(e3.id), i2 = null == t3 ? void 0 : t3.source, u2 = null != (a2 = null == l3 ? void 0 : l3.status) ? a2 : null == i2 ? void 0 : i2.status, s2 = "number" != typeof u2 ? void 0 : 0 === u2 ? "no HTTP response (network/CORS, onLine=".concat("undefined" == typeof navigator ? "unknown" : navigator.onLine, ")") : "status ".concat(u2), c2 = null == r2 ? void 0 : r2.progress, d2 = (null == c2 ? void 0 : c2.bytesUploaded) || 0, p2 = null != (o2 = null != (n2 = null == c2 ? void 0 : c2.bytesTotal) ? n2 : null == r2 ? void 0 : r2.size) ? o2 : 0, m2 = (null == c2 ? void 0 : c2.uploadStarted) ? Date.now() - c2.uploadStarted : void 0, f2 = [null == t3 ? void 0 : t3.name, s2, (null == r2 ? void 0 : r2.meta.uploadId) ? void 0 : "no presigned URL was issued", "sent ".concat(d2, "/").concat(p2, "B").concat(void 0 === m2 ? "" : " after ".concat(m2, "ms")), "undefined" == typeof document ? void 0 : "visibility=".concat(document.visibilityState), null == t3 ? void 0 : t3.message, null == t3 ? void 0 : t3.details].filter(Boolean), y2 = "S3 upload failed: ".concat(f2.join(" | "));
        el(e3.id, y2);
      }
    }), W.on("upload-success", (e3) => {
      var t3;
      e3 && (null == (t3 = _.current) || t3.call(_, e3));
    }), W.on("complete", async (e3) => {
      let t3 = U.current;
      if (!O.current) {
        O.current = true;
        let i2 = e3.successful;
        if (!(null == i2 ? void 0 : i2.length)) {
          O.current = false;
          return;
        }
        if ((0, m.AB)(t3)) {
          let e4 = i2.map((e5) => e5.meta.uploadId);
          null == A || A({ uploadIds: e4 }), _.current || i2.forEach((e5) => {
            W.setFileMeta(e5.id, { citationInfo: { s3FileId: e5.meta.uploadId, citationId: null, s3Key: e5.meta.key, fileName: e5.name, fileType: e5.type, resourceType: "UPLOAD" } });
          }), O.current = false;
          return;
        }
        let u2 = i2.map((e4) => (W.setFileMeta(e4.id, { processing: true }), { fileName: e4.name, fieldId: e4.meta.uploadId, s3Key: e4.meta.key })).map((e4) => {
          let { fieldId: t4 } = e4;
          return { fileId: t4 };
        });
        try {
          var l3, a2, n2, o2, r2;
          if (t3 === m.A9.Enum.CHAT_PDF) {
            if (w) {
              let e5 = i2[0];
              if (!e5) return;
              let n3 = encodeURIComponent(null != (a2 = e5.name) ? a2 : "document.pdf");
              await K({ feature: t3, value: "".concat(e5.meta.key, ",").concat(n3, ",").concat(f.a.PPC) }), null == (l3 = z.current) || l3.call(z, { feature: t3 });
            } else {
              let e5 = i2.map((e6) => {
                var t4;
                return { uploadId: e6.meta.uploadId, fileName: null != (t4 = e6.name) ? t4 : "document.pdf", source: f.a.DASHBOARD };
              });
              null == (n2 = z.current) || n2.call(z, { files: e5, feature: t3 });
            }
            O.current = false;
            return;
          }
          if (t3 === m.A9.Enum.PLAGIARISM) {
            await Promise.all(i2.map((e5) => {
              var l4, a3, n3;
              let o3 = null != (n3 = null == (a3 = e5.name) || null == (l4 = a3.split(".").pop()) ? void 0 : l4.toLowerCase()) ? n3 : "unknown";
              return K({ feature: t3.toLowerCase(), value: "".concat(e5.meta.key, ",").concat(o3) });
            })), O.current = false, null == (o2 = z.current) || o2.call(z, { feature: t3 });
            return;
          }
          if (t3 === m.A9.Enum.CONSOLIDATED_CHECKS) {
            w && (await Promise.all(i2.map((e5) => K({ feature: t3, value: "".concat(e5.meta.key) }))), null == (r2 = z.current) || r2.call(z, { feature: t3 })), O.current = false;
            return;
          }
          if (t3 === m.A9.Enum.REFERENCE_CHECKS || t3 === m.A9.Enum.JOURNAL_FIT || t3 === m.A9.Enum.AI_DETECTION || t3 === m.A9.Enum.TIP_TAP_IMPORT || t3 === m.A9.Enum.SUGGESTIONS || t3 === m.A9.Enum.CONSOLIDATED_CHECKS_RHS) {
            i2.forEach((e5) => {
              W.setFileMeta(e5.id, { processing: false, citationInfo: { s3FileId: e5.meta.uploadId, citationId: null, s3Key: e5.meta.key } });
            }), G(true, t3 === m.A9.Enum.TIP_TAP_IMPORT ? "Upload complete (Tiptap Import)" : t3 === m.A9.Enum.JOURNAL_FIT ? "Upload complete (Journal Fit)" : t3 === m.A9.Enum.SUGGESTIONS ? "Upload complete (Suggestions)" : t3 === m.A9.Enum.REFERENCE_CHECKS ? "Upload complete (Reference Checks)" : t3 === m.A9.Enum.CONSOLIDATED_CHECKS_RHS ? "Upload complete (Consolidated Checks RHS)" : "Upload complete (AI Detection)", ""), O.current = false;
            return;
          }
          if (t3 === m.A9.Enum.RESEARCH_AND_CITE || t3 === m.A9.Enum.CITATION_IMPORT) {
            let e5 = i2.map((e6) => e6.meta.uploadId);
            null == A || A({ uploadIds: e5 });
            return;
          }
          let e4 = await Q(u2, t3);
          O.current = false, e4.fileExtractionDetails.forEach((e5) => {
            let t4 = i2.find((t5) => t5.meta.uploadId === e5.fileId);
            if (t4) if (W.setFileMeta(t4.id, { processing: false }), e5.status) W.setFileMeta(t4.id, { citationInfo: { s3FileId: e5.fileId, citationId: e5.userCitationId } }), X({ fileName: t4.name || "unknown-file.pdf", fileType: t4.type, fileId: e5.fileId, userCitationId: e5.userCitationId, uploadedAt: Date.now(), isSelected: true }), G(true, "Successful upload and extraction", t4.id);
            else {
              let l4 = e5.message || "Extraction failed. Please try again.";
              el(t4.id, l4, l4);
            }
          });
        } catch (l4) {
          O.current = false;
          let e4 = i2.map((e5) => e5.id);
          W.removeFiles(e4);
          let t4 = (0, y.F)(l4).errorReason || "Something went wrong during the upload. Please try again.";
          G(false, t4, ""), D.current ? B(t4) : L({ title: t4, color: "danger" });
        }
      }
    }), W.on("upload", () => {
      D.current || B(void 0);
    }), W.on("file-added", () => {
      D.current && B(void 0);
    }), W.on("restriction-failed", (e3, t3) => {
      var l3;
      let a2 = J.current, n2 = true === t3.isTooManyFiles && a2.maxFilesReachedMessage ? a2.maxFilesReachedMessage : void 0, o2 = !!n2, r2 = n2 || (0, g.v)(t3, a2.maxFiles, a2.maxTotalFileSize, a2.maxFileSize, a2.allowedFileTypes, U.current);
      G(false, r2, "", null != (l3 = null == e3 ? void 0 : e3.size) ? l3 : void 0), B(r2), Y.current && clearTimeout(Y.current), Y.current = setTimeout(() => {
        D.current ? B(r2) : L({ title: r2, color: o2 ? "warning" : "danger" }), Y.current = null;
      }, 100);
    }), () => {
      W.destroy();
    }), [W]);
    let es = (0, I.useCallback)(() => M.current, []), ec = (0, I.useCallback)(() => N.current, []), ed = (0, I.useMemo)(() => ({ addFile: eo, updateFileMeta: er, maxFiles: h, maxFileSize: E2, removeFile: ee, removeAllFiles: et, fileCitationInfo: en, areFilesProcessing: ea, files: { ...Z }, getFiles: $, getConversationId: es, getUploadedFileList: ec, restrictionErrorMessage: H, setRestrictionErrorMessage: q, resetErrors: eu, triggerLibraryAttach: ei }), [Z, $, eo, er, h, E2, ee, et, ea, en, es, ec, H, q, eu, ei]);
    return (0, a.jsx)(u.P2, { uppy: W, children: (0, a.jsx)(C.Provider, { value: ed, children: t2 }) });
  }, F = () => {
    let e2 = (0, I.useContext)(C);
    if (!e2) throw Error("useUppyContext must be used within FileUploaderProvider");
    return e2;
  };
}, 55151: (e, t, l) => {
  l.d(t, { v: () => o });
  var a = l(66381), n = l(18818);
  let o = (e2, t2, l2, o2, r, i) => {
    var u;
    let s = "", c = (null == e2 || null == (u = e2.message) ? void 0 : u.toLowerCase()) || "";
    return c.includes("you can only upload:") && r ? "File type not supported. Try uploading a ".concat((0, n.f)(r), " file.") : c.includes("only upload") && !c.includes("you can only upload:") || c.includes("too many") ? i === a.A9.Enum.WRITE ? "You've reached the max. limit of ".concat(t2, " files allowed in this chat. Start a new chat to upload more files.") : "You can upload only ".concat(t2, " file").concat(1 === t2 ? "" : "s", " at a time.") : c.includes("exceeds maximum allowed size") || c.includes("too large") ? "File is too large. Files must be ".concat(o2 ? o2 / 1048576 : o2, " MB ").concat(1 === t2 ? "" : " each", " or less. Please upload a smaller file. ") : c.includes("but maximum allowed size") ? "Combined size too large (".concat(l2 ? l2 / 1048576 : l2, " MB max for now).") : c.includes("at least") || c.includes("select at least") ? "This prompt needs at least 1 file attachment for optimal output." : c.includes("type") || c.includes("not allowed") ? "File type not supported yet. Try uploading a PDF, CSV, XLSX, PPTX, DOCX, or image." : (null == e2 ? void 0 : e2.message) || "File upload restriction failed.";
  };
}, 87428: (e, t, l) => {
  l.d(t, { LX: () => c, Ut: () => s });
  var a = l(78773), n = l(53239);
  let o = { s3UploadHistory: "s3-upload-history" }, r = (e2) => {
    let t2 = (0, a.useQueryClient)();
    return (0, n.useCallback)((l2) => {
      t2.setQueriesData({ queryKey: [o.s3UploadHistory, e2] }, (e3) => {
        var t3;
        return (null == e3 || null == (t3 = e3.pages) ? void 0 : t3.length) ? l2(e3) : e3 || { pages: [], pageParams: [] };
      });
    }, [t2, e2]);
  }, i = (e2, t2) => (l2) => ({ ...l2, pages: l2.pages.map((l3) => ({ ...l3, content: l3.content.map((l4) => l4.fileId === e2 ? { ...l4, isSelected: t2 } : l4) })) }), u = (e2) => (t2) => {
    var l2;
    return (null == (l2 = t2.pages) ? void 0 : l2.length) ? { ...t2, pages: t2.pages.map((t3, l3) => 0 === l3 ? { ...t3, content: [e2, ...t3.content] } : t3) } : t2;
  }, s = (e2) => {
    let t2 = r(e2);
    return (0, n.useCallback)((e3, l2) => {
      t2(i(e3, l2));
    }, [t2]);
  }, c = (e2) => {
    let t2 = r(e2);
    return (0, n.useCallback)((e3) => {
      t2(u(e3));
    }, [t2]);
  };
} }]);
