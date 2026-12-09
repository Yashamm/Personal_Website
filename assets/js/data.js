/**
 * Structured Engineering Portfolio Data — Yasham Amar Mundada
 * -----------------------------------------------------------
 * TIP: To add photos/videos for Quadratic 3D later, drop files into
 * `./assets/media/` and replace the `placeholder` block with `media: [...]`.
 */

window.PORTFOLIO_DATA = {
  /* ========================================================================
     1. EXPERIENCE TIMELINE
     ======================================================================== */
  experience: [
    {
      id: 'quadratic-3d',
      role: 'Associate Process Engineer',
      company: 'Quadratic 3D',
      period: 'Mar 2025 – Present',
      location: 'Boston, MA',
      current: true,
      expandedByDefault: true,
      metricPills: [
        { text: '45% → 95% Aligner Accuracy (±0.2 mm)', tone: 'cyan' },
        { text: '50% Faster CT Metrology', tone: 'amber' },
        { text: '33% Faster Post-Processing', tone: 'cyan' }
      ],
      bullets: [
        'Lead end-to-end <strong>volumetric 3D printing</strong> process development across dental (orthodontic aligners) and optical lens applications.',
        'Designed and executed multi-factor <strong>DOE</strong> spanning machine, material, and environmental parameters—lifting <strong>orthodontic aligner</strong> dimensional accuracy from <span class="inline-code">45% → 95%</span> within <span class="inline-code">±0.2 mm</span>.',
        'Evaluated optical lens <strong>surface waviness</strong> via <strong>Talysurf surface profilometry</strong> and automated X-ray CT metrology using <strong>Dragonfly Python</strong> scripts, cutting characterization turnaround time by <span class="inline-code amber">50%</span>.',
        'Engineered scalable post-processing workflows delivering <span class="inline-code">33%</span> faster throughput while validating <strong>CMR-free sustainable resin</strong> formulations.'
      ],
      placeholder: {
        badge: 'Proprietary / Confidential',
        subtitle: 'Process visuals and metrology data from this role are proprietary and cannot be shared publicly.'
      },
      media: []
    },
    {
      id: 'eos-na',
      role: 'R&D Intern, Metal Additive Manufacturing',
      company: 'EOS North America',
      period: 'Aug 2024 – Mar 2025',
      location: 'Austin, TX',
      current: false,
      expandedByDefault: true,
      metricPills: [
        { text: 'Ti-6Al-4V • EOS M290 / M400', tone: 'cyan' },
        { text: '10+ TB In-Situ Sensor Data', tone: 'amber' },
        { text: '50% Reduced OQ/PQ Testing', tone: 'cyan' },
        { text: '$1.5M America Makes Program', tone: 'amber' }
      ],
      bullets: [
        'Executed full-cycle <span class="inline-code">Ti-6Al-4V</span> Laser Powder Bed Fusion (LPBF) qualification builds across <strong>EOS M290</strong>, <strong>M400-1</strong>, and <strong>M400-4</strong> platforms.',
        'Processed and analyzed <span class="inline-code amber">10+ TB</span> of multi-modal in-situ monitoring data (Optical Tomography, Melt Pool Monitoring, Powder Bed Vision, and LWIR) to quantify machine-to-machine signatures.',
        'Developed a Python-based statistical <strong>OQ/PQ qualification framework</strong> that establishes layer-wise tolerance bands and cuts physical qualification testing by <span class="inline-code">50%</span>.',
        'Evaluated <strong>EOS Smart Fusion</strong> real-time closed-loop laser power control and correlated OT thermal signatures against XCT porosity and microstructural defects for the <span class="inline-code amber">$1.5M</span> America Makes <em>Delta Qual</em> and <em>ACCELERATE</em> programs.'
      ],
      media: [
        {
          src: './assets/media/eos-delta-qual-framework.png',
          alt: 'EOS Delta Qual multi-machine in-situ monitoring statistical qualification framework',
          caption: 'Delta Qual Framework: Multi-machine (M290 / M400-1) Optical Tomography baseline signatures, ±10% statistical tolerance bands, ASTM build plate, and OT-to-XCT defect correlation.'
        },
        {
          src: './assets/media/eos-smart-fusion-clc.png',
          alt: 'EOS Smart Fusion real-time closed-loop control OT and MPM thermal stabilization',
          caption: 'ACCELERATE Program: EOS Smart Fusion real-time closed-loop control stabilizing thermal gray values across OT & MPM modalities on complex OQ builds (50% reduced testing).'
        }
      ]
    },
    {
      id: 'questek',
      role: 'Materials Design Engineer Intern',
      company: 'QuesTek Innovations',
      period: 'Jun 2023 – Aug 2023',
      location: 'Evanston, IL',
      current: false,
      expandedByDefault: false,
      metricPills: [
        { text: 'ICME • Thermo-Calc & PanX', tone: 'cyan' },
        { text: 'WAAM HY-80 Naval Steel', tone: 'amber' },
        { text: '+13% Fracture Toughness (T-EBC)', tone: 'cyan' }
      ],
      bullets: [
        'Applied Integrated Computational Materials Engineering (<strong>ICME</strong>) via <strong>Thermo-Calc</strong>, <strong>ICMD</strong>, and <strong>PanX</strong> for Wire Arc Additive Manufacturing (WAAM) of <span class="inline-code">HY-80</span> naval steel (<span class="inline-code">MIL-100S-1</span>) and aerospace Thermal-Environmental Barrier Coatings (T-EBC).',
        'Coupled PanX thermomechanical build simulations with Continuous Cooling Transformation (CCT) curves to design post-build heat-treatment schedules mitigating low-temperature brittle fracture.',
        'Performed <strong>Vickers indentation</strong> fracture toughness characterization on six synthesized multi-oxide T-EBC compositions, identifying a CMFAS-resistant candidate with <span class="inline-code amber">+13%</span> higher fracture toughness over benchmark coatings.',
        'Conducted CALPHAD & DICTRA diffusion modeling to screen anode STEM alloys for Boston Metal’s zero-CO₂ molten oxide electrolysis and supported AM cost modeling for a <span class="inline-code">$1.2M</span> ARPA-E award.'
      ],
      media: [
        {
          src: './assets/media/questek-tbc-calphad-vickers.png',
          alt: 'CALPHAD phase diagram, SEM microstructure, and Vickers indentation of T-EBC coatings',
          caption: 'Aero Turbine T-EBC Design: CALPHAD CMFAS phase equilibria, SEM microstructure (GdAP/Al₂O₃/YAM), and Struers Vickers indentation testing (+13% fracture toughness).'
        },
        {
          src: './assets/media/questek-waam-hy80.png',
          alt: 'PanX thermomechanical simulation and thermal profile for WAAM HY-80 steel',
          caption: 'WAAM HY-80 Naval Steel: PanX thermomechanical finite-element model and extracted thermal cycles integrated with CCT diagrams for heat-treatment design.'
        },
        {
          src: './assets/media/questek-tbc-cmfas.png',
          alt: 'Aero turbine blade CMFAS environmental degradation and multilayer T-EBC architecture',
          caption: 'CMFAS Degradation Mechanism & Multilayer Multiphase T-EBC Coating Architecture for Ceramic Matrix Composite (CMC) turbine blades.'
        },
        {
          src: './assets/media/questek-anode-calphad.png',
          alt: 'CALPHAD and DICTRA alloy screening for electrolytic iron extraction anode',
          caption: 'Green Steel Anode Screening: CALPHAD phase stability and 10,000-hour DICTRA diffusion profiles narrowing 200+ candidate alloys to top 5 STEM candidates.'
        }
      ]
    },
    {
      id: 'iqvia',
      role: 'Data Analyst',
      company: 'IQVIA (159 Solutions Inc.)',
      period: 'Jun 2021 – May 2022',
      location: 'Pune, India',
      current: false,
      expandedByDefault: false,
      metricPills: [
        { text: 'Python & Alteryx Pipelines', tone: 'cyan' },
        { text: '20+ Commercial KPIs', tone: 'amber' },
        { text: '+13% Sales Impact', tone: 'cyan' }
      ],
      bullets: [
        'Architected automated <strong>Python</strong> and <strong>Alteryx</strong> statistical ETL pipelines processing multi-million-row pharmaceutical claims and prescriber datasets across <span class="inline-code">20+</span> business KPIs.',
        'Delivered interactive <strong>Tableau</strong> executive dashboards mapping patient cohorts, physician referral networks, and regional demand patterns—driving <span class="inline-code amber">+13%</span> measured sales impact.'
      ],
      placeholder: {
        badge: 'Proprietary / Confidential',
        subtitle: 'Client analytics pipelines and executive dashboards are proprietary to IQVIA engagements.'
      },
      media: []
    }
  ],

  /* ========================================================================
     2. FILTERABLE PROJECTS GALLERY (WITH STAR BREAKDOWNS)
     ======================================================================== */
  projects: [
    {
      id: 'eos-predictive-lpbf',
      title: 'Predictive LPBF Qualification & Smart Fusion CLC',
      org: 'EOS North America • America Makes ($1.5M)',
      categories: ['Metal AM', 'Metrology & AI'],
      primaryTag: 'Ti-6Al-4V LPBF',
      excerpt: 'Data-driven OQ/PQ qualification framework built from 10+ TB of multi-modal in-situ sensor data and real-time EOS Smart Fusion closed-loop laser control.',
      metrics: ['Ti-6Al-4V', '10+ TB Sensor Data', '50% Less Testing', 'EOS M290/M400'],
      hasVideo: false,
      thumb: './assets/media/eos-delta-qual-framework.png',
      media: [
        {
          src: './assets/media/eos-delta-qual-framework.png',
          alt: 'Delta Qual statistical qualification workflow across EOS M290 and M400 machines',
          caption: 'Delta Qual 4-Step Pipeline: Multi-machine sensor capture, gas-flow & spatial variance mapping, ±10% statistical tolerance envelope, and OT vs. XCT defect validation.'
        },
        {
          src: './assets/media/eos-smart-fusion-clc.png',
          alt: 'EOS Smart Fusion closed-loop control comparison on OT and MPM signals',
          caption: 'ACCELERATE Program: Real-time closed-loop laser power modulation (Smart Fusion) eliminating thermal hot/cold spots across complex Ti-6Al-4V OQ geometries.'
        }
      ],
      star: {
        situation: 'Qualifying metal LPBF parts across different machines (EOS M290, M400-1, M400-4, and multi-OEM systems) traditionally requires exhaustive, costly destructive mechanical testing due to machine-to-machine thermal and gas-flow variability.',
        approach: 'Aggregated and analyzed 10+ TB of synchronized in-situ monitoring signals (Optical Tomography, Melt Pool Monitoring, Powder Bed Vision, LWIR) across baseline and complex ASTM qualification builds. Built a Python statistical framework establishing reference signatures and layer-wise tolerance bands, and validated real-time closed-loop laser power adjustment using EOS Smart Fusion.',
        tools: ['EOS M290 / M400-1 / M400-4', 'EOS Smart Fusion (CLC)', 'Optical Tomography (OT)', 'Melt Pool Monitoring (MPM)', 'Python Statistical Modeling', 'X-Ray CT Correlation'],
        results: [
          'Cut physical OQ/PQ qualification testing requirements by 50% while preserving aerospace-grade defect detection.',
          'Processed 10+ TB of multi-modal in-situ sensor streams across machines and geographic sites.',
          'Demonstrated real-time thermal "healing" of overheating defects with closed-loop OT control.',
          'Published peer-reviewed findings (2025) and authored deliverables for $1.5M America Makes programs.'
        ]
      }
    },
    {
      id: 'alsi10mg-fracture-prediction',
      title: 'Failure Location Prediction in LPBF AlSi10Mg',
      org: 'Penn State University • M.S. Thesis',
      categories: ['Metal AM', 'Metrology & AI'],
      primaryTag: 'XCT + Fracture ML',
      excerpt: 'Modified Void Descriptor Function (VDF) and in-situ photodiode modeling predicting tensile fracture locations across 60 LPBF AlSi10Mg specimens with 81% accuracy.',
      metrics: ['81% Accuracy', '60 Specimens', 'AlSi10Mg', 'Additive Manufacturing (2025)'],
      hasVideo: false,
      thumb: './assets/media/thesis-vdf-prediction.png',
      media: [
        {
          src: './assets/media/thesis-vdf-prediction.png',
          alt: 'Modified Void Descriptor Function equation, slice model, and 81% failure location accuracy',
          caption: 'Modified Void Descriptor Function (VDF) incorporating pore volume, pore-pore interaction, free-surface proximity, and stress concentration—achieving 81% fracture location accuracy.'
        },
        {
          src: './assets/media/thesis-xct-tensile-workflow.png',
          alt: 'LPBF AlSi10Mg sample fabrication, 3D XCT pore reconstruction, tensile testing and DIC',
          caption: 'End-to-End Experimental & Metrology Workflow: Energy-density DOE across 60 specimens, 3D XCT pore segmentation, DIC tensile strain mapping, and optical fractography.'
        },
        {
          src: './assets/media/thesis-photodiode-correlation.png',
          alt: 'In-situ photodiode signal heatmaps correlated with XCT pores and fracture planes',
          caption: 'In-Situ Photodiode Correlation: Spatial photodiode heatmaps linked directly to XCT pore clusters to enable non-destructive mechanical property prediction.'
        },
        {
          src: './assets/media/thesis-pore-cloud.png',
          alt: '3D reconstructed XCT pore cloud in AlSi10Mg gauge section',
          caption: '3D Reconstructed XCT Void Network inside an LPBF AlSi10Mg tensile gauge section.'
        }
      ],
      star: {
        situation: 'Internal stochastic porosity (lack-of-fusion and keyhole voids) drives premature scatter in tensile ductility and fracture location in LPBF AlSi10Mg parts, yet full-volume X-ray CT and destructive testing are too expensive for serial production.',
        approach: 'Fabricated 60 AlSi10Mg tensile specimens spanning wide volumetric energy density regimes (<40 to >80 J/mm³). Reconstructed 3D pore networks from XCT using Python/AVIZO/Dragonfly, tracked fracture sites via Digital Image Correlation (DIC) and optical microscopy, formulated a physics-informed Modified Void Descriptor Function (VDF) weighting pore size, clustering, stress concentration, and free-surface proximity, and linked findings to in-situ photodiode time-series.',
        tools: ['X-Ray CT (Dragonfly / AVIZO)', 'Python & OpenCV', 'Digital Image Correlation (DIC)', 'Optical Fractography', 'In-Situ Photodiode Analytics', 'LPBF AlSi10Mg'],
        results: [
          'Predicted exact axial tensile fracture location with 81% accuracy across diverse porosity regimes.',
          'Characterized tens of thousands of 3D pores across 60 systematically printed AlSi10Mg specimens.',
          'Published in Additive Manufacturing (2025, Article 104935) with Dr. Allison Beese’s research group.'
        ]
      }
    },
    {
      id: 'diw-smart-ceramics',
      title: 'Direct Ink Writing (DIW) of Smart Ceramics',
      org: 'Penn State University • Electroactive Materials Lab',
      categories: ['Materials & ICME', 'Metrology & AI', 'DfAM & Prototyping'],
      primaryTag: 'DIW + COMSOL + ML',
      excerpt: 'Custom-built Ender 3D DIW ceramic printer paired with multi-fidelity COMSOL CFD simulations and Gaussian Process / ML classifiers predicting printability at 92%+ accuracy.',
      metrics: ['92%+ ML Accuracy', 'Custom Ender 3D DIW', 'COMSOL CFD', 'Multi-Fidelity GP'],
      hasVideo: true,
      thumb: './assets/media/diw-surrogate-ml.png',
      video: {
        src: './assets/media/diw-ceramic-print.mp4',
        poster: './assets/media/diw-ender3-hardware.png',
        caption: 'Live extrusion test: Custom-engineered Ender 3D Direct Ink Writing (DIW) gantry printing shear-thinning smart ceramic slurry.'
      },
      media: [
        {
          src: './assets/media/diw-surrogate-ml.png',
          alt: 'Gaussian Process surrogate model and 3D ML printability classifier for Direct Ink Writing',
          caption: 'Computational Surrogate Pipeline: Latin Hypercube DOE + COMSOL simulations feeding a Gaussian Process layer-height model and 3D ML printability classifier (92%+ accuracy).'
        },
        {
          src: './assets/media/diw-ender3-hardware.png',
          alt: 'SOLIDWORKS CAD extruder, modified Ender 3D DIW printer, and experimental DOE tracks',
          caption: 'Hardware Engineering: SOLIDWORKS custom paste-extruder CAD, retrofitted Ender 3D DIW platform, and single-track print-parameter DOE.'
        },
        {
          src: './assets/media/diw-sintering-samples.png',
          alt: 'Multilayer DIW printed ceramic cylinders, cubes, and debinding/sintering thermal profile',
          caption: 'Experimental Validation: Multilayer shape-retention stability (cylinders & cubes) plus debinding/sintering thermal profiles for volumetric shrinkage and relative density.'
        },
        {
          src: './assets/media/diw-multifidelity-framework.jpg',
          alt: 'Multi-fidelity 2D/3D COMSOL and experimental surrogate modeling using Emukit',
          caption: 'Multi-Fidelity Emukit Architecture combining 100+ low-fidelity 2D CFD runs, high-fidelity 3D simulations, and physical DIW experiments.'
        }
      ],
      star: {
        situation: 'Direct Ink Writing (DIW) of smart piezoelectric/functional ceramic slurries relies heavily on trial-and-error tuning of ink rheology, nozzle diameter, gap height, and print speed, while full 3D non-Newtonian CFD simulations are computationally prohibitive.',
        approach: 'Engineered a custom pneumatic/auger DIW extruder in SOLIDWORKS and retrofitted an Ender 3D motion system for experimental slurry printing. Coupled 2D/3D multiphase COMSOL CFD simulations of shear-thinning slurry deposition with an Emukit multi-fidelity Gaussian Process surrogate and ML printability classifier, validated through multilayer printing, debinding, and sintering density studies.',
        tools: ['COMSOL Multiphysics', 'Python (Emukit / scikit-learn)', 'SOLIDWORKS CAD', 'Custom Ender 3D DIW', 'Ceramic Slurry Rheology', 'Debinding & Sintering'],
        results: [
          'Achieved 92%+ classification accuracy separating printable vs. non-printable parameter regimes, cutting experimental trials by >75%.',
          'Quantified layer-height predictions with explicit GP uncertainty bounds across nozzle diameter and gap height space.',
          'Successfully printed, debound, and sintered crack-free, low-porosity multilayer ceramic geometries on an in-house DIW platform.'
        ]
      }
    },
    {
      id: 'questek-waam-tbc',
      title: 'WAAM HY-80 Heat Treatment & Aero T-EBC Design',
      org: 'QuesTek Innovations • America Makes / NASA',
      categories: ['Materials & ICME', 'Metal AM'],
      primaryTag: 'ICME / CALPHAD',
      excerpt: 'Computational alloy & process design combining Thermo-Calc, PanX thermomechanical modeling, and Vickers indentation testing for naval WAAM steel and turbine coatings.',
      metrics: ['+13% Toughness', 'HY-80 Steel', 'Thermo-Calc / PanX', 'NASA & Navy'],
      hasVideo: false,
      thumb: './assets/media/questek-tbc-calphad-vickers.png',
      media: [
        {
          src: './assets/media/questek-tbc-calphad-vickers.png',
          alt: 'CALPHAD phase diagram, SEM microstructure, and Vickers indentation on T-EBC coatings',
          caption: 'NASA T-EBC Project: CALPHAD ternary phase equilibria against CMFAS deposits, SEM phase verification, and Struers Vickers indentation fracture toughness (+13%).'
        },
        {
          src: './assets/media/questek-waam-hy80.png',
          alt: 'WAAM HY-80 naval steel PanX thermomechanical simulation and thermal cycle CCT analysis',
          caption: 'America Makes WAAM HY-80: PanX finite-element thermal modeling integrated with CCT transformation curves to design tempering & heat-treatment cycles.'
        },
        {
          src: './assets/media/questek-tbc-cmfas.png',
          alt: 'Turbine blade CMFAS degradation schematic and multilayer coating architecture',
          caption: 'Aero-Engine CMFAS Degradation Environment and Multilayer Oxide T-EBC Coating Architecture.'
        },
        {
          src: './assets/media/questek-anode-calphad.png',
          alt: 'Boston Metal electrolytic iron extraction anode CALPHAD and DICTRA screening',
          caption: 'Bonus ICME Engagement (Boston Metal): CALPHAD & 10,000-hr DICTRA diffusion screening of 200+ alloys for zero-CO₂ iron electrolysis.'
        }
      ],
      star: {
        situation: 'Next-generation aerospace CMC turbine blades suffer rapid CMFAS environmental degradation above 1300 °C, while large-scale WAAM fabrication of naval HY-80 steel substitutes (MIL-100S-1) exhibits inconsistent in-process tempering and low-temperature brittleness.',
        approach: 'Leveraged Thermo-Calc, FactSage, and QuesTek ICMD to model multiphase oxide stability against molten CMFAS deposits, followed by experimental Vickers indentation fracture toughness evaluation on 6 synthesized compositions. Concurrently extracted thermophysical properties and simulated WAAM thermal histories in PanX, mapping cooling curves onto HY-80 CCT plots to specify post-build heat treatments.',
        tools: ['Thermo-Calc & DICTRA', 'PanX Thermomechanical FEA', 'QuesTek ICMD', 'FactSage', 'Vickers Microhardness & Toughness', 'SEM Microstructural Analysis'],
        results: [
          'Identified a CMFAS-resistant multiphase T-EBC composition exhibiting +13% higher fracture toughness over benchmark coatings.',
          'Defined quantitative thermal profile windows and heat-treatment schedules for naval WAAM HY-80 steel components.',
          'Down-selected top 5 oxidation-resistant STEM anode alloys from 200+ candidates for green steel electrolysis.'
        ]
      }
    },
    {
      id: 'lded-solidification-map',
      title: 'LDED Solidification & Microstructure Process Map',
      org: 'IIT Gandhinagar • AMPRG (2 Publications)',
      categories: ['Metal AM', 'Materials & ICME'],
      primaryTag: 'LDED • Al-0.5Sc-0.5Si',
      excerpt: 'Multilayer heat-transfer & fluid-flow modeling coupled with analytical KGT/CET solidification theory to engineer equiaxed vs. columnar grain structures in Al-0.5Sc-0.5Si.',
      metrics: ['2 IJHMT Papers', 'Al-0.5Sc-0.5Si', 'FORTRAN CFD', 'CET Process Map'],
      hasVideo: false,
      thumb: './assets/media/lded-cet-model.png',
      media: [
        {
          src: './assets/media/lded-cet-model.png',
          alt: 'Columnar-to-equiaxed transition map and multilayer LDED heat transfer fluid flow model',
          caption: 'Coupled Modeling Pipeline: Analytical CET curve (Python + Thermo-Calc) integrated with 3D FORTRAN heat-transfer & Marangoni fluid-flow melt-pool simulation.'
        },
        {
          src: './assets/media/lded-process-map.png',
          alt: 'Effect of preheating, beam diameter, laser power, and scan speed on Al-0.5Sc-0.5Si solidification morphology',
          caption: 'Published Solidification Process Maps: Impact of build-plate preheating (298–573 K), beam diameter, laser power (510–910 W), and scan speed on columnar-to-equiaxed transition.'
        },
        {
          src: './assets/media/lded-meltpool-sim.gif',
          alt: 'Animated multilayer multimaterial LDED melt pool temperature simulation',
          caption: 'Animated Multilayer Multimaterial LDED Thermal Simulation showing moving laser heat source and interlayer remelting.'
        },
        {
          src: './assets/media/lded-multilayer-mesh.png',
          alt: 'Dynamic adaptive mesh for multilayer multimaterial LDED deposition',
          caption: 'Adaptive Layer-Addition Mesh Architecture for functionally graded multimaterial LDED deposition.'
        },
        {
          src: './assets/media/lded-thermal-cycles.png',
          alt: 'Simulated thermal cycles across monitoring points during multilayer LDED',
          caption: 'Extracted Multi-Pass Thermal Cycles quantifying reheating peaks and solidification cooling rates.'
        }
      ],
      star: {
        situation: 'High-strength Al-Sc alloys deposited via Laser Directed Energy Deposition (LDED) are prone to anisotropic columnar grain growth unless thermal gradient (G) and solidification velocity (R) are precisely engineered across build layers.',
        approach: 'Adapted a 3D FORTRAN heat-transfer and fluid-flow solver to capture moving laser scanning, layer-by-layer mesh activation, dwell times, and remelting. Computed KGT dendrite tip undercooling and Columnar-to-Equiaxed Transition (CET) boundaries in Python using Thermo-Calc phase data, validating predictions against experimental EBSD microstructures.',
        tools: ['Thermo-Calc', 'Python (NumPy / Matplotlib)', 'FORTRAN Numerical CFD', 'Fiji ImageJ', 'Tecplot', 'EBSD & Solidification Theory'],
        results: [
          'Co-authored two peer-reviewed publications in International Journal of Heat and Mass Transfer (2021 & 2022).',
          'Demonstrated heated build-platform control (298–573 K) to systematically shift solidification toward fine equiaxed grains.',
          'Extended the numerical solver to multilayer, functionally graded multimaterial LDED thermal cycles.'
        ]
      }
    },
    {
      id: 'dfam-ntopology-container',
      title: 'DfAM Topology Optimization & Impact Latticing',
      org: 'Penn State University • DfAM Studio',
      categories: ['Metal AM', 'DfAM & Prototyping'],
      primaryTag: 'nTopology & Magics',
      excerpt: 'Mars Sample Return-inspired 100 ft drop-impact container and lightweight aerospace brackets designed via generative design, field-driven nTopology lattices, and Magics build prep.',
      metrics: ['<0.5 kg Mass Target', '100 ft Drop Load', 'nTopology', 'Materialise Magics'],
      hasVideo: false,
      thumb: './assets/media/dfam-ntopology-lattices.png',
      media: [
        {
          src: './assets/media/dfam-ntopology-lattices.png',
          alt: 'Periodic, gyroid, and Voronoi field-driven lattices engineered in nTopology',
          caption: 'Field-Driven Latticing in nTopology: Comparing TPMS gyroid, strut-based periodic, and stochastic Voronoi lattice architectures for energy absorption and lightweighting.'
        },
        {
          src: './assets/media/dfam-drop-container.png',
          alt: 'Impact-absorbing lattice container CAD, build preparation, and printed prototype',
          caption: 'Mars Sample Return-Inspired Impact Container: Multi-directional load optimization, conformal lattice core, Magics orientation/support strategy, and physical prototype.'
        },
        {
          src: './assets/media/dfam-topology-opt.png',
          alt: 'Topology optimization and static structural FEA of aerospace bracket in nTopology and SOLIDWORKS',
          caption: 'Aerospace Bracket Topology Optimization & Static FEA Verification across SOLIDWORKS and nTopology.'
        },
        {
          src: './assets/media/dfam-magics-buildprep.png',
          alt: 'Thermal distortion simulation and support minimization in Materialise Magics and Atlas 3D',
          caption: 'LPBF Build Preparation & Distortion Minimization using Materialise Magics and Atlas 3D thermal stress prediction.'
        }
      ],
      star: {
        situation: 'Designing a <0.5 kg additively manufactured containment vessel capable of surviving omnidirectional 100 ft drop impacts within a fixed LPBF build envelope requires co-optimizing energy-absorbing geometry, printability, and residual-stress distortion.',
        approach: 'Performed generative design and static/buckling FEA on AlSi10Mg load-bearing components, engineered periodic, gyroid, and field-driven Voronoi impact lattices in nTopology, and evaluated build orientations, support volumes, and residual distortion profiles in Materialise Magics and Atlas 3D.',
        tools: ['nTopology', 'SOLIDWORKS', 'Materialise Magics', 'Atlas 3D', 'Generative Design & FEA', 'LPBF & FDM Prototyping'],
        results: [
          'Reduced structural mass while meeting omnidirectional impact constraints under the 0.5 kg target.',
          'Minimized LPBF support volume and predicted post-support distortion within ±0.22–0.26 mm bounds.',
          'Validated manufacturability and internal lattice fidelity via physical prototyping.'
        ]
      }
    }
  ],

  /* ========================================================================
     3. TECHNICAL SKILLS MATRIX
     ======================================================================== */
  skills: [
    {
      id: 'characterization',
      title: 'Materials Characterization & Failure Analysis',
      code: 'LAB // METROLOGY',
      accent: 'cyan',
      items: [
        'X-ray CT (XCT)',
        'Optical Microscopy',
        'Metallography',
        'Talysurf Surface Profilometry',
        'Vickers Microhardness & Fracture Toughness',
        'AM Defect Analysis (Keyhole / LoF)',
        'Ceramic & Resin Rheology',
        'SEM / EBSD / XRD Interpretation',
        'Digital Image Correlation (DIC)'
      ],
      showcaseMedia: {
        src: './assets/media/characterization-sem-ebsd-doe.png',
        caption: 'Characterization Toolkit: SEM/EBSD/XRD microstructure & tensile verification, ImageJ powder particle-size analysis, 3D scan reconstruction, and Minitab ANOVA.'
      }
    },
    {
      id: 'am-processes',
      title: 'Additive Manufacturing & Post-Processing',
      code: 'PROCESS // QUAL',
      accent: 'amber',
      items: [
        'LPBF (EOS M290 / M400-1 / M400-4)',
        'Volumetric 3D Printing (Dental & Optical)',
        'Wire Arc Additive Manufacturing (WAAM)',
        'Laser Directed Energy Deposition (LDED)',
        'Direct Ink Writing (DIW)',
        'OQ / PQ Qualification Frameworks',
        'In-Situ Monitoring (OT, MPM, Vision, LWIR)',
        'Heat Treatment Modeling & CCT',
        'Thermal-Environmental Barrier Coatings',
        'Design of Experiments (DOE)'
      ]
    },
    {
      id: 'icme-cad',
      title: 'ICME, CAD & Metrology Software',
      code: 'SIM // DESIGN',
      accent: 'cyan',
      items: [
        'Thermo-Calc & DICTRA',
        'PanX & QuesTek ICMD',
        'COMSOL Multiphysics',
        'Dragonfly (ORS)',
        'AVIZO',
        'Fiji ImageJ',
        'SOLIDWORKS',
        'nTopology (nTop)',
        'Materialise Magics',
        'Atlas 3D / FactSage'
      ]
    },
    {
      id: 'programming-ai',
      title: 'Programming, AI & Analytics',
      code: 'CODE // DATA',
      accent: 'amber',
      items: [
        'Python (NumPy, SciPy, Pandas, scikit-learn)',
        'OpenCV & Automated Image Processing',
        'Dragonfly Python CT Automation',
        'Statistical Process Control & Modeling',
        'Gaussian Process Surrogates (Emukit)',
        'AI-Assisted Engineering Workflows',
        'Alteryx ETL Pipelines',
        'Tableau Dashboards',
        'FORTRAN (Thermal CFD)'
      ]
    }
  ],

  /* ========================================================================
     4. RESEARCH PUBLICATIONS
     ======================================================================== */
  publications: [
    {
      year: '2025',
      venue: 'University of Texas Digital Repository • SFF / America Makes',
      title: 'Predictive Qualification of Laser Powder Bed Fusion: Leveraging Multi-Modal In-Situ Monitoring and Real-Time Control for Part Qualification',
      authorsHtml: 'Parikh, Y., <strong>Mundada, Y.</strong>, &amp; Roy, A. (2025).',
      citationText: 'Parikh, Y., Mundada, Y., & Roy, A. (2025). Predictive Qualification of Laser Powder Bed Fusion: Leveraging Multi-Modal In-Situ Monitoring and Real-Time Control for Part Qualification. https://repositories.lib.utexas.edu/items/3444949d-0ffb-4e56-9d76-c26254dffad7',
      url: 'https://repositories.lib.utexas.edu/items/3444949d-0ffb-4e56-9d76-c26254dffad7',
      badge: 'Metal LPBF • In-Situ'
    },
    {
      year: '2025',
      venue: 'Additive Manufacturing, Vol. 104935 (Elsevier)',
      title: 'Identifying fracture location in additively manufactured samples based on defect characteristics: demonstration using AlSi10Mg',
      authorsHtml: 'Huang, N., Furton, E. T., <strong>Mundada, Y. A.</strong>, &amp; Beese, A. M. (2025).',
      citationText: 'Huang, N., Furton, E. T., Mundada, Y. A., & Beese, A. M. (2025). Identifying fracture location in additively manufactured samples based on defect characteristics: demonstration using AlSi10Mg. Additive Manufacturing, 104935. https://doi.org/10.1016/j.addma.2025.104935',
      url: 'https://doi.org/10.1016/j.addma.2025.104935',
      badge: 'X-Ray CT • AlSi10Mg'
    },
    {
      year: '2022',
      venue: 'International Journal of Heat and Mass Transfer, Vol. 202, 123679',
      title: 'Microstructure engineering during directed energy deposition of Al-0.5Sc-0.5Si using heated build platform',
      authorsHtml: 'Peer-Reviewed Journal Article • Co-authored by <strong>Mundada, Y. A.</strong> (IIT Gandhinagar AMPRG).',
      citationText: 'Microstructure engineering during directed energy deposition of Al-0.5Sc-0.5Si using heated build platform. Int. J. of Heat and Mass Transfer, 202, 123679. https://doi.org/10.1016/j.ijheatmasstransfer.2022.123679',
      url: 'https://doi.org/10.1016/j.ijheatmasstransfer.2022.123679',
      badge: 'LDED • Microstructure'
    },
    {
      year: '2021',
      venue: 'International Journal of Heat and Mass Transfer, Vol. 186, 122492',
      title: 'Investigation of temperature distribution and solidification morphology in multilayered directed energy deposition of Al-0.5Sc-0.5Si alloy',
      authorsHtml: 'Peer-Reviewed Journal Article • Co-authored by <strong>Mundada, Y. A.</strong> (IIT Gandhinagar AMPRG).',
      citationText: 'Investigation of temperature distribution and solidification morphology in multilayered directed energy deposition of Al-0.5Sc-0.5Si alloy. Int. J. of Heat and Mass Transfer, 186, 122492. https://doi.org/10.1016/j.ijheatmasstransfer.2021.122492',
      url: 'https://doi.org/10.1016/j.ijheatmasstransfer.2021.122492',
      badge: 'LDED • Solidification'
    }
  ],

  /* ========================================================================
     5. BEYOND ENGINEERING — HOBBIES & ARTWORK
     ======================================================================== */
  hobbies: [
    {
      title: 'Lakeside Village',
      medium: 'Painting • Acrylic / Gouache',
      src: './assets/media/hobby-painting-village.jpg',
      alt: 'Lakeside village painting by Yasham Mundada',
      caption: 'Lakeside Village — Hand-painted landscape with water reflections.'
    },
    {
      title: 'Portrait Study',
      medium: 'Graphite & Charcoal Sketch',
      src: './assets/media/hobby-sketch-portrait.jpg',
      alt: 'Hand-drawn graphite portrait sketch by Yasham Mundada',
      caption: 'Portrait Study — Freehand graphite and shading sketch.'
    },
    {
      title: 'Crested Bird & Nest',
      medium: 'Colored Pencil Illustration',
      src: './assets/media/hobby-sketch-bird.jpg',
      alt: 'Colored pencil illustration of a bird beside its nest by Yasham Mundada',
      caption: 'Crested Bird & Nest — Layered colored-pencil wildlife study.'
    },
    {
      title: 'Cooking, Museums & Travel',
      medium: 'Life Outside the Lab',
      featured: true,
      src: './assets/media/hobby-collage.jpg',
      alt: 'Collage of Yasham Mundada hobbies including painting, cooking, museum visits, and photography',
      caption: 'Snapshots outside engineering — painting, cooking experiments, aquariums, natural history museums, and travel.'
    }
  ]
};
