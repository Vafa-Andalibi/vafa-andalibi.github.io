(function () {
  "use strict";

  function cleanLatex(str) {
    if (!str) return "";
    return str
      .replace(/\{\\c\{c\}\}/g, "ç")
      .replace(/\\~\{n\}/g, "ñ")
      .replace(/\\&/g, "&")
      .replace(/---/g, "—")
      .replace(/--/g, "–")
      .replace(/[{}]/g, "")
      .trim();
  }

  function formatAuthors(raw) {
    if (!raw) return "";
    var cleaned = cleanLatex(raw);
    var parts = cleaned.split(/\s+and\s+/i).map(function (name) {
      var trimmed = name.trim();
      if (trimmed.indexOf(",") !== -1) {
        var split = trimmed.split(",");
        trimmed = (split[1] ? split[1].trim() + " " : "") + split[0].trim();
      }
      if (/Andalibi/i.test(trimmed)) {
        return "<strong>" + trimmed + "</strong>";
      }
      return trimmed;
    });
    return parts.join(", ");
  }

  function bibtexSorter(a, b) {
    var ya = parseInt(a.entryTags.year, 10) || 0;
    var yb = parseInt(b.entryTags.year, 10) || 0;
    if (ya !== yb) return yb - ya;
    return (a.entryTags.title || "").localeCompare(b.entryTags.title || "");
  }

  function renderEntries(rawList, targetSelector) {
    var parsed = [];
    for (var i = 0; i < rawList.length; i++) {
      var res = bibtexParse.toJSON(rawList[i]);
      if (res && res[0]) parsed.push(res[0]);
    }
    parsed.sort(bibtexSorter);

    var html = "";
    for (var j = 0; j < parsed.length; j++) {
      var tags = parsed[j].entryTags;
      var title = cleanLatex(tags.title);
      var authors = formatAuthors(tags.author);
      var venue = cleanLatex(tags.booktitle || tags.journal || "");
      var year = cleanLatex(tags.year);
      var note = cleanLatex(tags.note);
      var url = tags.url ? tags.url.trim() : "";

      var titleHtml = url
        ? '<a href="' + url + '" target="_blank" rel="noopener">' + title + "</a>"
        : title;

      var noteHtml = note ? ' <span class="pub-note">(' + note + ")</span>" : "";

      html +=
        '<div class="span12 pub-entry">' +
        '<p class="pub-title">' + titleHtml + "</p>" +
        '<p class="pub-meta">' +
        authors +
        "<br>" +
        "<em>" + venue + "</em>" +
        (year ? ", " + year : "") +
        noteHtml +
        "</p>" +
        "</div>";
    }

    if (html) {
      $(targetSelector).append(html);
    }
  }

  if (typeof journal_bibtex !== "undefined" && journal_bibtex.length) {
    renderEntries(journal_bibtex, "#journal-papers");
  }
  if (typeof conference_bibtex !== "undefined" && conference_bibtex.length) {
    renderEntries(conference_bibtex, "#conference-papers");
  }
})();
