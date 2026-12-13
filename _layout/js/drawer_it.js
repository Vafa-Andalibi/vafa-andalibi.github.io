(function () {
  "use strict";

  var svgEl = document.getElementById("skill_svg");
  if (!svgEl || typeof d3 === "undefined" || typeof skillset === "undefined") {
    return;
  }

  // Category configuration: supports custom category sets via window.skillsetCategories
  // or falls back cleanly to the default 4-category schema.
  var categories = window.skillsetCategories || [
    { key: "Programming/Scripting Languages", label: "Programming", color: "#FFDD89" },
    { key: "Tools/Frameworks", label: "Tools", color: "#F26223" },
    { key: "OS", label: "OSs", color: "#957244" },
    { key: "Other Skills", label: "Others", color: "#222222" }
  ];

  var PROJECT_COLOR = "#53e8ea";
  var allProjects = Object.keys(skillset);

  // Deduplicate items per category in insertion order
  var categoryItems = categories.map(function (cat) {
    var seen = {};
    var items = [];
    allProjects.forEach(function (proj) {
      var list = skillset[proj][cat.key] || [];
      list.forEach(function (item) {
        if (!seen[item]) {
          seen[item] = true;
          items.push(item);
        }
      });
    });
    return items;
  });

  // Build ordered node list with two invisible spacer slots separating Projects from Skills
  var nodes = [];
  allProjects.forEach(function (name) {
    nodes.push({ name: name, type: "project", color: PROJECT_COLOR, hidden: false });
  });
  var spacerTopIdx = nodes.length;
  nodes.push({ name: "", type: "spacer", color: "none", hidden: true });

  var categoryRanges = [];
  categories.forEach(function (cat, catIdx) {
    var start = nodes.length;
    categoryItems[catIdx].forEach(function (name) {
      nodes.push({
        name: name,
        type: "skill",
        catKey: cat.key,
        catLabel: cat.label,
        color: cat.color,
        hidden: false
      });
    });
    var end = nodes.length - 1;
    categoryRanges.push({
      label: cat.label,
      color: cat.color,
      start: start,
      end: end,
      count: categoryItems[catIdx].length
    });
  });

  var spacerBottomIdx = nodes.length;
  nodes.push({ name: "", type: "spacer", color: "none", hidden: true });

  var N = nodes.length;

  // Build symmetric adjacency matrix (fixes the legacy OS-chord lookup bug)
  function buildMatrix(spacerWeight) {
    var m = [];
    for (var i = 0; i < N; i++) {
      var row = [];
      for (var j = 0; j < N; j++) row.push(0);
      m.push(row);
    }

    for (var pIdx = 0; pIdx < allProjects.length; pIdx++) {
      var projData = skillset[allProjects[pIdx]];
      for (var sIdx = spacerTopIdx + 1; sIdx < spacerBottomIdx; sIdx++) {
        var skillNode = nodes[sIdx];
        var arr = projData[skillNode.catKey] || [];
        if (arr.indexOf(skillNode.name) !== -1) {
          m[pIdx][sIdx] = 2;
          m[sIdx][pIdx] = 1;
        }
      }
    }

    m[spacerTopIdx][spacerBottomIdx] = spacerWeight;
    m[spacerBottomIdx][spacerTopIdx] = spacerWeight;
    return m;
  }

  var baseMatrix = buildMatrix(0);
  var totalRealWeight = 0;
  for (var r = 0; r < N; r++) {
    for (var c = r; c < N; c++) {
      totalRealWeight += baseMatrix[r][c];
    }
  }

  var emptyPerc = 0.16;
  var emptyStroke = Math.max(4, Math.round(totalRealWeight * emptyPerc));
  var matrix = buildMatrix(emptyStroke);

  // Rotate so the two invisible spacers sit cleanly at top and bottom (12 o'clock / 6 o'clock)
  var offset = (emptyStroke / (totalRealWeight + emptyStroke)) * (Math.PI / 2);

  function startAngle(d) {
    return d.startAngle + offset;
  }
  function endAngle(d) {
    return d.endAngle + offset;
  }

  // Canonical logical geometry (tight radii + crisp 16px font = high readability on all screens)
  var innerRadius = 150;
  var outerRadius = 176;
  var labelOffset = 9;

  var chord = d3.layout
    .chord()
    .padding(0.035)
    .sortSubgroups(d3.descending)
    .matrix(matrix);

  var svg = d3.select("#skill_svg").attr("preserveAspectRatio", "xMidYMid meet");
  svg.selectAll("*").remove();

  var rootG = svg.append("g").attr("class", "wheel-root");

  // Track locked selection (from click/tap) vs hover
  var lockedIndex = null;

  function isHiddenIndex(idx) {
    return idx === spacerTopIdx || idx === spacerBottomIdx;
  }

  function highlightNode(idx) {
    rootG
      .selectAll(".chord path")
      .transition()
      .duration(180)
      .style("opacity", function (d) {
        if (isHiddenIndex(d.source.index) || isHiddenIndex(d.target.index)) return 0;
        if (idx === null) return 0.78;
        return d.source.index === idx || d.target.index === idx ? 0.92 : 0.08;
      });

    rootG
      .selectAll(".group-arc")
      .transition()
      .duration(180)
      .style("opacity", function (d) {
        if (isHiddenIndex(d.index)) return 0;
        if (idx === null) return 1;
        if (d.index === idx) return 1;
        var connected = matrix[idx][d.index] > 0 || matrix[d.index][idx] > 0;
        return connected ? 1 : 0.25;
      });

    rootG
      .selectAll(".titles")
      .transition()
      .duration(180)
      .style("opacity", function (d) {
        if (isHiddenIndex(d.index)) return 0;
        if (idx === null) return 1;
        if (d.index === idx) return 1;
        var connected = matrix[idx][d.index] > 0 || matrix[d.index][idx] > 0;
        return connected ? 1 : 0.22;
      })
      .style("font-weight", function (d) {
        if (idx === null) return "400";
        return d.index === idx ? "700" : "400";
      });

    var pills = document.querySelectorAll(".skill-quick-pill");
    for (var i = 0; i < pills.length; i++) {
      var pillIdx = parseInt(pills[i].getAttribute("data-idx"), 10);
      if (idx !== null && pillIdx === idx) {
        pills[i].classList.add("active");
      } else {
        pills[i].classList.remove("active");
      }
    }
  }

  function showDetailCard(idx) {
    var panel = document.getElementById("skill-detail-card");
    if (!panel) return;

    if (idx === null || isHiddenIndex(idx)) {
      panel.classList.remove("active");
      panel.innerHTML = "";
      return;
    }

    var node = nodes[idx];
    var html = '<button type="button" class="skill-detail-close" aria-label="Close">&times;</button>';

    if (node.type === "project") {
      var proj = skillset[node.name] || {};
      var desc = proj.description || "Selected engineering and research project.";
      var tags = [];
      categories.forEach(function (cat) {
        (proj[cat.key] || []).forEach(function (item) {
          tags.push('<span class="skill-tag" style="border-color:' + cat.color + ';">' + item + "</span>");
        });
      });

      html += "<h4>" + node.name + "</h4>";
      html += '<p class="skill-detail-body">' + desc + "</p>";
      if (tags.length) {
        html += '<div class="skill-tags">' + tags.join("") + "</div>";
      }
    } else if (node.type === "skill") {
      var linked = [];
      for (var p = 0; p < allProjects.length; p++) {
        if (matrix[p][idx] > 0) {
          linked.push({ idx: p, name: allProjects[p] });
        }
      }
      html += "<h4>" + node.name + ' <span class="skill-detail-cat">(' + node.catLabel + ")</span></h4>";
      if (linked.length) {
        html += '<p class="skill-detail-body">Used across ' + linked.length + (linked.length === 1 ? " project: " : " projects: ");
        html += linked
          .map(function (item) {
            return '<a href="#skills" class="skill-project-jump" data-proj-idx="' + item.idx + '">' + item.name + "</a>";
          })
          .join(", ");
        html += ".</p>";
      }
    }

    panel.innerHTML = html;
    panel.classList.add("active");

    var closeBtn = panel.querySelector(".skill-detail-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        lockedIndex = null;
        highlightNode(null);
        showDetailCard(null);
      });
    }

    var jumpLinks = panel.querySelectorAll(".skill-project-jump");
    for (var k = 0; k < jumpLinks.length; k++) {
      jumpLinks[k].addEventListener("click", function (ev) {
        ev.preventDefault();
        var targetIdx = parseInt(this.getAttribute("data-proj-idx"), 10);
        if (!isNaN(targetIdx) && targetIdx >= 0 && targetIdx < allProjects.length) {
          lockedIndex = targetIdx;
          highlightNode(targetIdx);
          showDetailCard(targetIdx);
        }
      });
    }
  }

  function handleNodeClick(d) {
    if (isHiddenIndex(d.index)) return;
    if (d3.event && d3.event.stopPropagation) {
      d3.event.stopPropagation();
    }
    if (lockedIndex === d.index) {
      lockedIndex = null;
      highlightNode(null);
      showDetailCard(null);
    } else {
      lockedIndex = d.index;
      highlightNode(d.index);
      showDetailCard(d.index);
    }
  }

  function handleNodeMouseOver(d) {
    if (isHiddenIndex(d.index)) return;
    if (lockedIndex === null) {
      highlightNode(d.index);
    }
  }

  function handleNodeMouseOut(d) {
    if (isHiddenIndex(d.index)) return;
    if (lockedIndex === null) {
      highlightNode(null);
    }
  }

  // 1. Draw chords
  rootG
    .append("g")
    .attr("class", "chord")
    .selectAll("path")
    .data(chord.chords)
    .enter()
    .append("path")
    .attr("d", d3.svg.chord().radius(innerRadius).startAngle(startAngle).endAngle(endAngle))
    .style("fill", function (d) {
      return nodes[d.target.index] ? nodes[d.target.index].color : "#957244";
    })
    .style("opacity", function (d) {
      return isHiddenIndex(d.source.index) || isHiddenIndex(d.target.index) ? 0 : 0.78;
    })
    .style("pointer-events", function (d) {
      return isHiddenIndex(d.source.index) || isHiddenIndex(d.target.index) ? "none" : "auto";
    })
    .on("mouseover", function (d) {
      if (lockedIndex !== null) return;
      d3.select(this).style("opacity", 0.95);
    })
    .on("mouseout", function (d) {
      if (lockedIndex !== null) return;
      d3.select(this).style("opacity", 0.78);
    });

  // 2. Draw inner arcs (projects & skills)
  rootG
    .append("g")
    .attr("class", "arcs")
    .selectAll("path")
    .data(chord.groups)
    .enter()
    .append("path")
    .attr("class", "group-arc")
    .style("fill", function (d) {
      return nodes[d.index].color;
    })
    .style("stroke", function (d) {
      return nodes[d.index].color;
    })
    .style("opacity", function (d) {
      return isHiddenIndex(d.index) ? 0 : 1;
    })
    .style("cursor", function (d) {
      return isHiddenIndex(d.index) ? "default" : "pointer";
    })
    .style("pointer-events", function (d) {
      return isHiddenIndex(d.index) ? "none" : "auto";
    })
    .attr(
      "d",
      d3.svg
        .arc()
        .innerRadius(innerRadius)
        .outerRadius(outerRadius)
        .startAngle(startAngle)
        .endAngle(endAngle)
    )
    .on("mouseover", handleNodeMouseOver)
    .on("mouseout", handleNodeMouseOut)
    .on("click", handleNodeClick);

  // 3. Draw radial labels
  var labelG = rootG
    .append("g")
    .attr("class", "chordWrapper")
    .selectAll("g.group")
    .data(chord.groups)
    .enter()
    .append("g")
    .attr("class", "group");

  var texts = labelG
    .append("text")
    .each(function (d) {
      d.angle = (d.startAngle + d.endAngle) / 2 + offset;
    })
    .attr("dy", ".35em")
    .attr("class", "titles")
    .style("cursor", function (d) {
      return isHiddenIndex(d.index) ? "default" : "pointer";
    })
    .attr("text-anchor", function (d) {
      return d.angle > Math.PI ? "end" : "start";
    })
    .attr("transform", function (d) {
      var deg = (180 * d.angle) / Math.PI - 90;
      return (
        "rotate(" +
        deg +
        ")translate(" +
        (outerRadius + labelOffset) +
        ")" +
        (d.angle > Math.PI ? "rotate(180)" : "")
      );
    })
    .text(function (d) {
      return isHiddenIndex(d.index) ? "" : nodes[d.index].name;
    })
    .on("mouseover", handleNodeMouseOver)
    .on("mouseout", handleNodeMouseOut)
    .on("click", handleNodeClick);

  // Measure actual longest radial label so outer category rings NEVER collide with labels
  var maxTextLen = 0;
  texts.each(function (d) {
    if (!isHiddenIndex(d.index) && this.getComputedTextLength) {
      var len = this.getComputedTextLength();
      if (len > maxTextLen) maxTextLen = len;
    }
  });

  var catRingRadius = Math.max(270, outerRadius + labelOffset + maxTextLen + 14);
  var catLabelRadius = catRingRadius + 19;

  // 4. Draw outer category ring segments directly from actual group angle spans
  var groups = chord.groups();
  var outerRings = [
    {
      label: "Projects & Systems",
      color: PROJECT_COLOR,
      startAngle: groups[0].startAngle + offset,
      endAngle: groups[allProjects.length - 1].endAngle + offset
    }
  ];

  categoryRanges.forEach(function (cr) {
    if (cr.count > 0) {
      outerRings.push({
        label: cr.label,
        color: cr.color,
        startAngle: groups[cr.start].startAngle + offset,
        endAngle: groups[cr.end].endAngle + offset
      });
    }
  });

  var outerArcGen = d3.svg
    .arc()
    .innerRadius(catRingRadius)
    .outerRadius(catRingRadius + 3)
    .startAngle(function (d) {
      return d.startAngle;
    })
    .endAngle(function (d) {
      return d.endAngle;
    });

  var outerGroup = rootG.append("g").attr("class", "outer-categories");

  outerGroup
    .selectAll("path")
    .data(outerRings)
    .enter()
    .append("path")
    .attr("d", outerArcGen)
    .style("fill", function (d) {
      return d.color;
    })
    .style("stroke", function (d) {
      return d.color;
    });

  outerGroup
    .selectAll("text")
    .data(outerRings)
    .enter()
    .append("text")
    .attr("class", "category-titles")
    .attr("dy", ".35em")
    .attr("text-anchor", "middle")
    .attr("transform", function (d) {
      var mid = (d.startAngle + d.endAngle) / 2;
      var deg = (180 * mid) / Math.PI - 90;
      var flip = mid > Math.PI / 2 && mid < (3 * Math.PI) / 2 ? -90 : 90;
      return "rotate(" + deg + ")translate(" + catLabelRadius + ")rotate(" + flip + ")";
    })
    .text(function (d) {
      return d.label;
    });

  // 5. Auto-fit a symmetric square viewBox around the actual rendered bounding box
  //    so zero labels or rings can ever clip on any device or zoom level.
  function fitViewBox() {
    var halfExtent = catLabelRadius + 24;
    try {
      var bbox = rootG.node().getBBox();
      if (bbox && bbox.width > 0 && bbox.height > 0) {
        var maxSide = Math.max(
          Math.abs(bbox.x),
          Math.abs(bbox.y),
          Math.abs(bbox.x + bbox.width),
          Math.abs(bbox.y + bbox.height)
        );
        halfExtent = Math.ceil(maxSide + 18);
      }
    } catch (e) {
      // Fallback to computed radius
    }
    svg.attr("viewBox", -halfExtent + " " + -halfExtent + " " + halfExtent * 2 + " " + halfExtent * 2);
  }

  fitViewBox();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitViewBox);
  }

  // 6. Populate quick-select project pills below the wheel for effortless tap/click exploration
  var pillContainer = document.getElementById("skill-quick-pills");
  if (pillContainer) {
    pillContainer.innerHTML = allProjects
      .map(function (projName, idx) {
        return (
          '<button type="button" class="skill-quick-pill" data-idx="' +
          idx +
          '">' +
          projName +
          "</button>"
        );
      })
      .join("");

    var pillBtns = pillContainer.querySelectorAll(".skill-quick-pill");
    for (var b = 0; b < pillBtns.length; b++) {
      pillBtns[b].addEventListener("click", function () {
        var targetIdx = parseInt(this.getAttribute("data-idx"), 10);
        if (lockedIndex === targetIdx) {
          lockedIndex = null;
          highlightNode(null);
          showDetailCard(null);
        } else {
          lockedIndex = targetIdx;
          highlightNode(targetIdx);
          showDetailCard(targetIdx);
        }
      });
    }
  }

  // Clicking empty space on the SVG clears locked highlight
  svg.on("click", function () {
    if (lockedIndex !== null) {
      lockedIndex = null;
      highlightNode(null);
      showDetailCard(null);
    }
  });
})();
