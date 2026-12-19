const a = "internet", n = (e) => (e ?? "").trim().toLowerCase() === a, o = (e) => e.publication_type === "webpage" || n(e.journal), t = (e) => n(e.journal) ? "" : e.journal ?? "";
export { o as i, t as s };
