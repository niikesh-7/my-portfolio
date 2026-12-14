export const projects = [
  {
    slug: "etabs-structural-analysis",
    number: "01",
    category: "Structural Engineering",
    title:
      "Earthquake-Resistant Design of a Multi-Storied Commercial Co-operative Building",
    metaTitle: "Earthquake-Resistant Building Design",
    software: "ETABS 2022 · SAFE · AutoCAD",
    shortDescription:
      "Final-year project: analysis and design of a two-block RCC special moment-resisting frame commercial building in Kathmandu, using ETABS and NBC 105:2025.",
    tags: [
      "Seismic Analysis",
      "Reinforced Concrete Design",
      "Response Spectrum Analysis",
      "Ductile Detailing",
      "Raft Foundation",
      "Structural Modeling",
    ],
    standards: [
      "NBC 105:2025",
      "IS 456:2000",
      "IS 875 (Parts 1 and 2, 1987)",
      "IS 13920:2016",
      "SP 16",
      "ASME A17.1 (lift loads)",
    ],
    overview:
      "A final-year project at Pulchowk Campus, Institute of Engineering, Tribhuvan University (May 2026), covering the full analysis and design of a reinforced concrete special moment-resisting frame commercial co-operative building in Kathmandu. It has two blocks, A and B, each with a basement and a raft foundation. Completed as a team project with Hemant Jaishi, Naresh Prasad Bhatta and Rajesh Bhandari, supervised by Asst. Prof. Aakarsha Khawas.",
    keyFacts: [
      ["Structural system", "RCC special moment-resisting frame"],
      ["Height", "32.4 m per block, with basement"],
      ["Plinth area", "Block A 434.3 m², Block B 419.25 m²"],
      ["Foundation", "Raft (mat) foundation"],
      ["Site", "Kathmandu, soil type D, seismic zone factor Z = 0.35"],
      ["Materials", "M30 concrete, Fe500 steel"],
    ],
    objective: [
      "Design the building for safety, structural integrity and code compliance.",
      "Analyse it for gravity loads (dead and live) and earthquake loads in ETABS.",
      "Design and detail the structural members.",
      "Context noted in the project report: Nepal sits on an active subduction zone, the 2015 Gorkha earthquake damaged about 700,000 buildings, and roughly 95% of RCC buildings are still non-engineered.",
    ],
    methodology: [
      "Problem",
      "Data / Model",
      "Analysis",
      "Results",
      "Interpretation",
    ],
    methodologyDetails: [
      "A seismically safe commercial building for Kathmandu, in two blocks.",
      "Architectural plans in AutoCAD; M30 concrete and Fe500 steel; preliminary sizing of slab, beam and column; a 3D ETABS 2022 model with beams and columns as frame elements and slabs and walls as shells; cracked-section stiffness modifiers per NBC 105:2025 (beam 0.35, column 0.70, wall 0.50/0.80 of EcIg).",
      "Equivalent static method for serviceability (SLS) and modal response spectrum method for ultimate (ULS); load combinations including 1.2DL+1.5LL, DL+0.3LL±E and 0.9DL±E; irregularity, drift, sway, modal mass, column-beam capacity and eccentricity checks.",
      "Seismic weight, base shear, periods, drift, sway, modal mass, building separation, column-beam ratio and foundation checks (see Results).",
      "The first member sizes failed, so members were revised and the lift core re-detailed. Final design followed IS 456 with ductile detailing to IS 13920:2016.",
    ],
    myWork: [
      "Team scope: load calculations; ETABS modelling; base shear and irregularity checks; detailed design of slabs, beams, columns, staircase, lift core and RC walls, basement walls, ramp and mat foundation; ductile-detailing drawings.",
      "My part: I worked on the seismic analysis, the design of beams, columns and basement walls, and the drawings for these members.",
      ,
    ],
    resultsTable: {
      head: ["Item", "Block A", "Block B"],
      rows: [
        ["Seismic weight", "45,203 kN", "48,597 kN"],
        ["Base shear, hand calculation", "7,413 kN", "7,970 kN"],
        ["Base shear, ETABS", "7,330 kN", "8,115 kN"],
        ["Fundamental period (ETABS)", "~1.18 s", "~1.35 s"],
        ["Modal mass captured", ">90% (99.96% by mode 26)", ">90%"],
        [
          "Maximum soil pressure (safe limit 150 kN/m²)",
          "116 kN/m²",
          "105.5 kN/m²",
        ],
      ],
    },
    results: [
      "Design coefficients (both blocks): ULS Cd = 0.164, SLS Cd = 0.158, spectral shape factor 2.25; ductility factor Rμ = 4, overstrength factor 1.5, importance factor 1.25.",
      "Drift limits: 0.006 for SLS and 0.025/4 = 0.00625 for ULS. The report marks all storeys within limits (Block A, X direction, SLS: maximum about 0.0047).",
      "Building separation: 129.9 mm required, 135 mm provided.",
      "Column-beam moment ratio: a sample check gives 1.81, against the NBC 105 limit of 1.2.",
      "Sway: all storeys are non-sway.",
      "Foundation: Block A raft needs 397 m² of the 434 m² plinth area, and both rafts pass the punching shear check.",
      "Final member sizes: slabs 125 mm; beams 600×700 (exterior), 400×600 (primary) and 300×400 (secondary); Block A columns 700×800.",
    ],
    learned: [
      "The preliminary sizes (375×550 primary beams, 350–575 mm columns) were not adequate. Block A exceeded the drift limit and Block B had a modal mass problem, so the members were enlarged.",
      "Shear walls around the lift core created large eccentricity. The fix was to detach the wall from the frame with a gap and design it as an independent element.",
      "Practical use of NBC 105:2025, IS 456 and IS 13920, including seismic gap, ductile detailing and strong-column/weak-beam checks.",
      "Teamwork, discussion and critical thinking.",
    ],
    improvements: [
      "Replace the assumed 150 kN/m² bearing capacity with a site geotechnical report.",
      "Add time-history and pushover analysis.",
      "Include non-structural elements: infill and partition walls, water tank, lift machinery.",
      "Coordinate with MEP and fire-safety layouts.",
    ],
  },
  {
    slug: "koshi-flood-risk",
    number: "02",
    category: "GIS / Flood Risk",
    title: "Koshi River Basin Flood Risk Analysis",
    software: "QGIS",
    shortDescription:
      "A GIS-based project exploring flood-risk analysis in the Koshi River Basin using spatial datasets and geospatial analysis.",
    tags: [
      "GIS",
      "Spatial Analysis",
      "Watershed Analysis",
      "DEM Processing",
      "Rainfall Data Analysis",
      "Flood-Risk Mapping",
    ],
    standards: [],
    overview: "[Add project overview here]",
    objective: "[Add project objective here]",
    methodology: [
      "Problem",
      "Data / Model",
      "Analysis",
      "Results",
      "Interpretation",
    ],
    myWork: "[Add exact task here]",
    results:
      "Results and findings will be added as the project documentation is finalized.",
    learned: "[Add what I learned here]",
    improvements: "[Add future improvements here]",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
