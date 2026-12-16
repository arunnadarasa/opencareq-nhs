/* ==========================================================================
   OpenCareQ v6.5.0 — Global Spotlight Command Palette, 205-Crystal Theater
   Controller, Hero Quantum Lattice Canvas & Cross-Portal Deep-Link Engine
   (`assets/ux/opencareq-command.js` · Zero External Dependencies · phi_present = False)
   ========================================================================== */
(function () {
  "use strict";
  const OCQ_PDB_INDEX = [{"n": 1, "key": "1h7x", "pdb": "1H7X", "btn": "1 · DPYD [4Fe-4S] (1H7X)", "tag": "PDB: 1H7X · 1.86 Å X-Ray · Chain A (7,924 Atoms)", "title": "1 · DPYD [4Fe-4S] (1H7X)", "cats": ["all", "gateg4", "pgx"], "kw": "DPYD [4Fe-4S] Electron Bridge & p.Tyr186Cys CAS(6e,6o) = 12q UHF  = 1.19 (Trap G25) CASCI/SKQD: 0.527 vs 0.540 CPIC: 50% 5-FU Dose"}, {"n": 2, "key": "3qm4", "pdb": "3QM4", "btn": "2 · CYP2D6 Heme (3QM4)", "tag": "PDB: 3QM4 · 2.85 Å X-Ray · Human CYP2D6 Chain A", "title": "2 · CYP2D6 Heme (3QM4)", "cats": ["all", "gateg4", "pgx"], "kw": "Human CYP2D6 Heme Compound I Core & *29 / *17 / *14 Pockets Fe–Cys443 = 2.340 Å Spin Gap: 35.2 → 9.25 kcal/mol SU(2) [U,S²] ≤ 3.35e-16 Donepezil/Tamoxifen Shield"}, {"n": 3, "key": "4gqs", "pdb": "4GQS", "btn": "3 · CYP2C19 Heme (4GQS)", "tag": "PDB: 4GQS · 2.87 Å X-Ray · Human CYP2C19 Chain A", "title": "3 · CYP2C19 Heme (4GQS)", "cats": ["all", "gateg4", "pgx"], "kw": "Human CYP2C19 Heme Propionate Pocket & *9 (p.Arg144His) Fe–Arg144 = 18.46 Å 308.9× AFR Enrichment CASCI/SKQD: 0.387 vs 0.380 NICE DG59 Stroke Shield"}, {"n": 4, "key": "4rl0", "pdb": "4RL0", "btn": "4 · NDM-1 Meropenem (4RL0)", "tag": "PDB: 4RL0 · 1.30 Å X-Ray · K. pneumoniae NDM-1 Chain A", "title": "4 · NDM-1 Meropenem (4RL0)", "cats": ["all", "gateg4", "pathogen"], "kw": "NDM-1 Dinuclear Zn(II)₂ Active Site + Hydrolyzed Meropenem Zn1..Zn2 = 3.809 Å k_cat = 273.8 s⁻¹ (37°C) CASCI TS: -33.4 kcal/mol Trap G29/G30 Guard"}, {"n": 5, "key": "6rmf", "pdb": "6RMF", "btn": "5 · NDM-1 Taniborbactam (6RMF)", "tag": "PDB: 6RMF · 1.51 Å X-Ray · NDM-1 + Bicyclic Boronate Taniborbactam", "title": "5 · NDM-1 Taniborbactam (6RMF)", "cats": ["all", "gateg4", "pathogen"], "kw": "NDM-1 + Covalent sp³-Boronate Taniborbactam (VNRX-5133) Zn1..Zn2 = 4.261 Å 1.574 e⁻ Charge Transfer Ki_QM = 21.6 nM (vs 20 nM) NHS Subscription Ready"}, {"n": 6, "key": "2hbs", "pdb": "2HBS", "btn": "6 · Deoxy-HbS Sickle (2HBS)", "tag": "PDB: 2HBS · 2.05 Å X-Ray · Human Deoxy-Haemoglobin S (Chain A/B)", "title": "6 · Deoxy-HbS Sickle (2HBS)", "cats": ["all", "gateg4"], "kw": "Deoxy-HbS High-Spin Quintet Fe(II) Doming & HBB Val6 Sickling Patch Fe Doming = 0.433 Å Fe–His92 = 2.399 Å Casgevy VF12 = 92.3% Blocks Voxelotor G33"}, {"n": 7, "key": "1gzx", "pdb": "1GZX", "btn": "7 · Oxy-Hb Singlet (1GZX)", "tag": "PDB: 1GZX · 2.10 Å X-Ray · Human Oxy-Haemoglobin (Pauling Biradoid)", "title": "7 · Oxy-Hb Singlet (1GZX)", "cats": ["all", "organ"], "kw": "Oxy-Hb Open-Shell Singlet Fe(III)–O₂•⁻ & 0.407 Å Perutz Doming Collapse Doming = 0.026 Å UHF  = 1.9981 CASCI(8,8): 148.4 kcal SKQD -31.1% @ K=6"}, {"n": 8, "key": "3vri", "pdb": "3VRI", "btn": "8 · HLA-B*57/58 Pocket (3VRI)", "tag": "PDB: 3VRI · 1.60 Å X-Ray · Human HLA-B*57:01 Class I + Abacavir (1KX)", "title": "8 · HLA-B*57/58 Pocket (3VRI)", "cats": ["all", "pgx"], "kw": "Human HLA Class I B/F-Pocket Neoantigen & SCAR Hypersensitivity Groove Ser116 H-Bond = 2.778 Å 6-Allele CVLP: 91.6% B*58:01 SCAR: 99.8% Trap G35 Equity Guard"}, {"n": 9, "key": "6nzp", "pdb": "6NZP", "btn": "9 · TYK2 JH2 -CD3 (6NZP)", "tag": "PDB: 6NZP · 2.35 Å X-Ray · Human TYK2 JH2 Pseudokinase + Deucravacitinib (LB7)", "title": "9 · TYK2 JH2 -CD3 (6NZP)", "cats": ["all", "organ"], "kw": "TYK2 JH2 Pseudokinase Pocket & -NH-CD3 Quantum Nuclear Tunnelling Shield Val690 Hinge = 2.930 Å Bell KIE = 13.82× M1 Suppressed -83.8% 1,850× TYK2 Selectivity"}, {"n": 10, "key": "5lpg", "pdb": "5LPG", "btn": "10 · NUDT15 Mg²⁺ (5LPG)", "tag": "PDB: 5LPG · 1.70 Å X-Ray · Human NUDT15 + Mg²⁺ + 6-Thio-GMP (71V)", "title": "10 · NUDT15 Mg²⁺ (5LPG)", "cats": ["all", "pgx"], "kw": "Human NUDT15 Mg²⁺ Active Site & p.Arg139Cys (NUDT15*3) α2 Salt Bridge Mg–Glu67 = 2.110 Å Arg139–Glu143 = 3.274 Å 49× Asian Enrichment Dual Screen: 91.8%"}, {"n": 11, "key": "7rfs", "pdb": "7RFS", "btn": "11 · Mpro + Nirmatrelvir (7RFS)", "tag": "PDB: 7RFS · 1.91 Å X-Ray · SARS-CoV-2 Mpro + Nirmatrelvir Thioimidate (4WI)", "title": "11 · Mpro + Nirmatrelvir (7RFS)", "cats": ["all", "pathogen"], "kw": "SARS-CoV-2 Mpro Cys145–Nirmatrelvir (1.804 Å) Reversible Covalent Adduct Cys145–C3 = 1.804 Å Ki_QM = 3.21 nM SKQD -75.7% @ K=6 Blocks Tacrolimus 34.6×"}, {"n": 12, "key": "3lpv", "pdb": "3LPV", "btn": "12 · Cisplatin DNA (3LPV)", "tag": "PDB: 3LPV · 1.77 Å X-Ray · Duplex DNA + Cisplatin 1,2-d(GpG) Cross-Link", "title": "12 · Cisplatin DNA (3LPV)", "cats": ["all", "organ"], "kw": "Cisplatin Pt(Z=78) 1,2-d(GpG) DNA Cross-Link & Relativistic SFX2C-1e Shield Pt–dG6:N7 = 2.073 Å SFX2C: -661.68 Ha +6h STS: 98.5% Cure Blocks t=0h STS G41"}, {"n": 13, "key": "3bns", "pdb": "3BNS", "btn": "13 · MT-RNR1 m.1555A>G (3BNS)", "tag": "PDB: 3BNS · 1.90 Å X-Ray · Human Mitochondrial 12S rRNA m.1555A>G Decoding A-Site", "title": "13 · MT-RNR1 m.1555A>G (3BNS)", "cats": ["all", "pgx"], "kw": "Human Mitochondrial 12S rRNA m.1555A>G (G1555≡C1494) & PALOH 26-Min NICU Shield G1555≡C1494 = 2.980 Å 35.0× Gentamicin Kd PALOH Swab = 26.0 min Blocks Blind Gent G42"}, {"n": 14, "key": "1i10", "pdb": "1I10", "btn": "14 · Human LDHA + NADH (1I10)", "tag": "PDB: 1I10 · 2.30 Å X-Ray · Human Muscle/Liver LDHA + NADH + Oxamate (OXM)", "title": "14 · Human LDHA + NADH (1I10)", "cats": ["all", "organ"], "kw": "Human LDHA Catalytic Pocket & Para-H₂ SABRE [1-¹³C]Pyruvate → Lactate Flux NADH→C1 = 3.292 Å His192 = 2.900 Å SABRE: 122,333× (0 mSv) Catches Normal-ALT MASH"}, {"n": 15, "key": "2vue", "pdb": "2VUE", "btn": "15 · HSA + Bilirubin (2VUE)", "tag": "PDB: 2VUE · 2.42 Å X-Ray · Human Serum Albumin + Photoisomerized 4Z,15E-Bilirubin (BLA 2001)", "title": "15 · HSA + Bilirubin (2VUE)", "cats": ["all", "organ"], "kw": "HSA Subdomain IB + 4Z,15E-Bilirubin & NICE CG98 Skin-Tone Phototherapy Equity BLA–Arg117 = 2.690 Å Eumelanin S₁ = 1.645 eV SpO₂ Bias +2.29% → +0.15% NICE CG98 TcB/TSB G45"}, {"n": 16, "key": "2hre", "pdb": "2HRE", "btn": "16 · Human FECH + PpIX (2HRE)", "tag": "PDB: 2HRE · 2.50 Å X-Ray · Human Mitochondrial [2Fe-2S] Ferrochelatase + Protoporphyrin IX", "title": "16 · Human FECH + PpIX (2HRE)", "cats": ["all", "gateg4"], "kw": "Human FECH [2Fe-2S] + Protoporphyrin IX (PP9 601) & Community Daylight PDT PP9–Tyr123 = 2.277 Å [2Fe-2S] = 2.710 Å Daylight PDT = 86.2% Blocks 31× Vori cSCC G46"}, {"n": 17, "key": "8a6e", "pdb": "8A6E", "btn": "17 · 100 ps XFEL Rhodopsin (8A6E)", "tag": "PDB: 8A6E · 1.80 Å 100 ps XFEL · Light-Activated Rhodopsin + Photo-Isomerized Retinal (RET 801)", "title": "17 · 100 ps XFEL Rhodopsin (8A6E)", "cats": ["all", "organ"], "kw": "100 ps XFEL Rhodopsin Retinal Schiff Base & 0.717 µm @ 10 nW HOM Q-OCT RET=Lys697 = 1.339 Å HOM Q-OCT = 0.717 µm 97.61× Ocular GVD Gain 10 nW (75,000× Safer)"}, {"n": 18, "key": "4udc", "pdb": "4UDC", "btn": "18 · Human GR + DEX (4UDC)", "tag": "PDB: 4UDC · 2.50 Å X-Ray · Human Glucocorticoid Receptor NR3C1 + Dexamethasone (DEX 1778)", "title": "18 · Human GR + DEX (4UDC)", "cats": ["all", "pgx"], "kw": "Human NR3C1 Glucocorticoid Receptor + DEX & Asthma–OCS–Diabetes β₁ Loop (G49) DEX–Arg611 = 2.897 Å DEX–Thr739 = 2.804 Å ≥4 OCS/yr = 2.06× T2D QTDA Trap G49"}, {"n": 19, "key": "5j13", "pdb": "5J13", "btn": "19 · TSLP + Tezepelumab (5J13)", "tag": "PDB: 5J13 · 2.30 Å X-Ray · Human TSLP Cytokine + Tezepelumab Fab (NICE TA880)", "title": "19 · TSLP + Tezepelumab (5J13)", "cats": ["all", "organ"], "kw": "Human TSLP + Tezepelumab (NICE TA880) Contracting the QTDA β₁ → 0 Loop Arg150–Glu110 = 2.869 Å NAVIGATOR = -62.8% NICE TA880 Biologic Contracts β₁ : 1 → 0"}, {"n": 20, "key": "7vsi", "pdb": "7VSI", "btn": "20 · Human SGLT2 + Empa (7VSI)", "tag": "PDB: 7VSI · 2.95 Å Cryo-EM · Human SGLT2–MAP17 + Empagliflozin (7R3 703)", "title": "20 · Human SGLT2 + Empa (7VSI)", "cats": ["all", "pgx"], "kw": "Human SGLT2–MAP17 + Empagliflozin & MHRA SADMANS Euglycaemic DKA Shield (G50) 7R3–Phe98 = 2.403 Å 7R3–Ser287 = 2.574 Å JBDS DKA ≥ 3.0 mmol/L SADMANS Guard G50"}, {"n": 21, "key": "4zgm", "pdb": "4ZGM", "btn": "21 · GLP-1R + Semaglutide (4ZGM)", "tag": "PDB: 4ZGM · 1.80 Å X-Ray · Human GLP-1R ECD + Semaglutide (SELECT / FLOW / TA875)", "title": "21 · GLP-1R + Semaglutide (4ZGM)", "cats": ["all", "organ"], "kw": "Human GLP-1 Receptor ECD + Semaglutide (4-Pillar CRMR Protection #2) Glu68–Arg36 = 2.748 Å SELECT HR = 0.80 FLOW HR = 0.76 NICE TA875 / NG28"}, {"n": 22, "key": "4pf3", "pdb": "4PF3", "btn": "22 · NR3C2 + ns-MRA 1.10Å (4PF3)", "tag": "PDB: 4PF3 · 1.10 Å Atomic X-Ray · Human NR3C2 MR-LBD + Non-Steroidal Antagonist (HFN)", "title": "22 · NR3C2 + ns-MRA 1.10Å (4PF3)", "cats": ["all", "organ"], "kw": "Human Mineralocorticoid Receptor (NR3C2) + Selective Non-Steroidal MRA (NICE TA877 / G60) Gln776–HFN = 2.630 Å 1.10 Å Atomic Res. FIDELIO HR = 0.82 K+ Gate Trap G60"}, {"n": 23, "key": "5jmy", "pdb": "5JMY", "btn": "23 · Neprilysin Zn²⁺ + LBQ657 (5JMY)", "tag": "PDB: 5JMY · 2.00 Å X-Ray · Human Neprilysin Catalytic Zn²⁺ + Sacubitrilat (LBQ657 / 6LD)", "title": "23 · Neprilysin Zn²⁺ + LBQ657 (5JMY)", "cats": ["all", "organ"], "kw": "Human Neprilysin (NEP) Zn²⁺ Active Site + Sacubitrilat & ≥36h ACEi Washout Shield (G59) Zn²⁺–LBQ657 = 2.085 Å PARADIGM HR = 0.80 ≥36h ACEi Washout Cascade Guard G59"}, {"n": 24, "key": "2p16", "pdb": "2P16", "btn": "24 · Factor Xa + Apixaban (2P16)", "tag": "PDB: 2P16 · 2.30 Å X-Ray · Human Coagulation Factor Xa + Apixaban (GG2)", "title": "24 · Factor Xa + Apixaban (2P16)", "cats": ["all", "pgx"], "kw": "Human Factor Xa S1/S4 Pocket + Apixaban & Clinker-UK Silent AF Stroke Prevention (G61) Gly216 N–O3 = 2.925 Å Stroke RR = 0.36 Apixaban 459.51 Da ConText Guard G61"}, {"n": 25, "key": "1o9s", "pdb": "1O9S", "btn": "25 · SETD7 + SAH Legacy (1O9S)", "tag": "PDB: 1O9S · 1.75 Å X-Ray · Human SETD7 Histone H3K4 Methyltransferase + SAH", "title": "25 · SETD7 + SAH Legacy (1O9S)", "cats": ["all", "organ"], "kw": "Human SETD7 (SET7/9) + SAH Cofactor & 10-Year UKPDS 80 Non-Markovian Chromatin Memory Glu228–SAH = 2.749 Å UKPDS HR = 0.76 MP2 = -596.59 Ha Age 45 +2.03 HLE yr"}, {"n": 26, "key": "4ey7", "pdb": "4EY7", "btn": "26 · Human AChE + Donepezil (4EY7)", "tag": "PDB: 4EY7 · 2.35 Å X-Ray · Human Acetylcholinesterase (AChE) + Donepezil (E20)", "title": "26 · Human AChE + Donepezil (4EY7)", "cats": ["all", "organ"], "kw": "Human Acetylcholinesterase Dual CAS/PAS Gorge + Donepezil & Lifecourse Dementia Shield Phe295–E20 = 2.936 Å Lancet RR = 0.55 Donepezil 379.50 Da CHRM1 Guard G21"}, {"n": 27, "key": "4d1o", "pdb": "4D1O", "btn": "27 · Human eNOS + BH4 (4D1O)", "tag": "PDB: 4D1O · 1.82 Å X-Ray · Human Endothelial Nitric Oxide Synthase (eNOS) + Heme + BH4 + L-Arg + Zn²⁺", "title": "27 · Human eNOS + BH4 (4D1O)", "cats": ["all", "gateg4"], "kw": "Human eNOS Oxygenase Core + BH4 Cofactor & Urban PM2.5 Spin-Chemistry Uncoupling Cys184–Fe = 2.363 Å Ser102–BH4 = 2.556 Å ΔE_MP2 = +1.331 eV Jones–Hore 2.0× G65"}, {"n": 28, "key": "4i6g", "pdb": "4I6G", "btn": "28 · Mammalian CRY2 + FAD (4I6G)", "tag": "PDB: 4I6G · 2.20 Å X-Ray · Mammalian Cryptochrome 2 (CRY2) Photolyase-Homology + FAD", "title": "28 · Mammalian CRY2 + FAD (4I6G)", "cats": ["all", "organ"], "kw": "Mammalian CRY2 Flavin Pocket + [FAD•⁻ ··· TrpH•⁺] Radical-Pair Circadian Magnetosensor Asp405–FAD = 2.734 Å His373–FAD = 2.901 Å B₀ = 50 µT Compass Spohn σ ≥ 0 G66"}, {"n": 29, "key": "5vf9", "pdb": "5VF9", "btn": "29 · Human SOD2 Mn (5VF9)", "tag": "PDB: 5VF9 · 1.82 Å X-Ray · Human Mitochondrial Manganese Superoxide Dismutase (SOD2) + Mn", "title": "29 · Human SOD2 Mn (5VF9)", "cats": ["all", "gateg4"], "kw": "Human Mitochondrial SOD2 Active-Site Mn Cofactor & Radical-Pair Superoxide Detoxification Asp159–Mn = 2.032 Å His74–Mn = 2.248 Å His163–Mn = 2.251 Å Triplet O₂•⁻ Sink"}, {"n": 30, "key": "1n45", "pdb": "1N45", "btn": "30 · Human HMOX1 + Heme (1N45)", "tag": "PDB: 1N45 · 1.50 Å X-Ray · Human Heme Oxygenase-1 (HMOX1) + Heme (Endogenous eCO Source)", "title": "30 · Human HMOX1 + Heme (1N45)", "cats": ["all", "gateg4"], "kw": "1.50 Å Human HMOX1 Heme Cleavage Pocket & Q-Breath 4.61 µm Endogenous eCO Channel His25–Fe = 1.986 Å Tyr134–HEM = 2.506 Å 4.61 µm QCL eCO NG245 Masking G67"}, {"n": 31, "key": "7aai", "pdb": "7AAI", "btn": "31 · Human HSA + PFOA (7AAI)", "tag": "PDB: 7AAI · 2.10 Å X-Ray · Human Serum Albumin (HSA) + Perfluorooctanoate (PFOA · 8PF)", "title": "31 · Human HSA + PFOA (7AAI)", "cats": ["all", "organ"], "kw": "2.10 Å Human Serum Albumin Sudlow Site II PFOA Forever-Chemical Persistence Pocket Ser489–8PF = 2.507 Å Tyr411–F12 = 2.493 Å t½ = 3.83 yr UKHSA 2026 G69"}, {"n": 32, "key": "1qnv", "pdb": "1QNV", "btn": "32 · ALAD + Pb²⁺ 6s² (1QNV)", "tag": "PDB: 1QNV · 2.50 Å X-Ray · 5-Aminolevulinate Dehydratase (ALAD) + Neurotoxic Pb²⁺ (6s² Lone Pair)", "title": "32 · ALAD + Pb²⁺ 6s² (1QNV)", "cats": ["all", "gateg4"], "kw": "2.50 Å ALAD Hemidirected [Cys3–Pb²⁺] Pocket & Dirac SFX2C-1e 6s² Lone-Pair Occlusion Cys133–Pb = 2.743 Å Mean S–Pb–S = 98.82° SFX2C = 98.10° UKHSA BLIC 5 µg/dL"}, {"n": 33, "key": "2w3m", "pdb": "2W3M", "btn": "33 · Human DHFR + Folate (2W3M)", "tag": "PDB: 2W3M · 1.60 Å X-Ray · Human Dihydrofolate Reductase (DHFR) + NADPH + Folic Acid (FOL)", "title": "33 · Human DHFR + Folate (2W3M)", "cats": ["all", "pgx"], "kw": "1.60 Å Human DHFR Ternary Complex & 2D Promoting-Vibration Hydride Tunnelling (Dec 2026 Flour Mandate) Glu30–FOL = 2.760 Å C4N–C7 = 3.191 Å KIE_H/D = 3.3022 Dec 2026 Folate G70"}, {"n": 34, "key": "6fcx", "pdb": "6FCX", "btn": "34 · Human MTHFR + FAD (6FCX)", "tag": "PDB: 6FCX · 2.50 Å X-Ray · Human MTHFR + FAD + S-Adenosylhomocysteine (SAH)", "title": "34 · Human MTHFR + FAD (6FCX)", "cats": ["all", "pgx"], "kw": "2.50 Å Human MTHFR FAD Cofactor Pocket & C677T Riboflavin (−8.2 mmHg SBP) Rescue Asp159–FAD = 2.404 Å Gln485–SAH = 2.659 Å 677TT −8.2 mmHg MRC Folate G70"}, {"n": 35, "key": "4lxz", "pdb": "4LXZ", "btn": "35 · Human HDAC2 + Zn²⁺ (4LXZ)", "tag": "PDB: 4LXZ · 1.85 Å X-Ray · Human Histone Deacetylase 2 (HDAC2) + Catalytic Zn²⁺ (Microbiome Target)", "title": "35 · Human HDAC2 + Zn²⁺ (4LXZ)", "cats": ["all", "organ"], "kw": "1.85 Å Human HDAC2 Catalytic Zn²⁺ Tunnel & SACN 30 g/day Microbiome Butyrate Epigenetics Asp269–Zn = 1.900 Å Asp181–Zn = 1.995 Å SACN 30 g/d Fibre RR = 0.78 · G72"}, {"n": 36, "key": "1db1", "pdb": "1DB1", "btn": "36 · Human VDR + Calcitriol (1DB1)", "tag": "PDB: 1DB1 · 1.80 Å X-Ray · Human Vitamin D Receptor (VDR) LBD + 1α,25-(OH)₂D₃ Calcitriol (VDX 428)", "title": "36 · Human VDR + Calcitriol (1DB1)", "cats": ["all", "organ"], "kw": "1.80 Å Human VDR Hormone Pocket & UK Winter Fitzpatrick V–VI Vitamin D Equity (Trap G73) Ser237–VDX = 2.781 Å His305–VDX = 2.808 Å Berry γ = π Fitzpatrick VI G73"}, {"n": 37, "key": "3c6g", "pdb": "3C6G", "btn": "37 · Human CYP2R1 + VitD3 (3C6G)", "tag": "PDB: 3C6G · 2.80 Å X-Ray · Human Hepatic Microsomal CYP2R1 + Vitamin D₃ (VD3 701) + Heme (HEM 601)", "title": "37 · Human CYP2R1 + VitD3 (3C6G)", "cats": ["all", "organ"], "kw": "2.80 Å Human Hepatic Vitamin D 25-Hydroxylase (CYP2R1) Heme–Secosteroid Channel Cys448–Fe = 2.099 Å Ala250–VD3 = 2.633 Å 25(OH)D ≥ 50 nM Pre-ZOL Check G76"}, {"n": 38, "key": "1zw5", "pdb": "1ZW5", "btn": "38 · Human FPPS + [Mg²⁺]₃ + ZOL (1ZW5)", "tag": "PDB: 1ZW5 · 2.00 Å X-Ray · Human Farnesyl Pyrophosphate Synthase (FPPS) + [Mg²⁺]₃ + Zoledronate (ZOL 901)", "title": "38 · Human FPPS + [Mg²⁺]₃ + ZOL (1ZW5)", "cats": ["all", "organ"], "kw": "2.00 Å Human FPPS Trinuclear [Mg²⁺]₃ Cluster & Zoledronate Chelation (NHS 2030 FLS) MG908–ZOL = 2.145 Å MP2 CT = 0.807 e ||[U_Z,U_D]|| = 1.356 NHS 2030 FLS G76"}, {"n": 39, "key": "3urf", "pdb": "3URF", "btn": "39 · Human RANKL–OPG (3URF)", "tag": "PDB: 3URF · 2.70 Å X-Ray · Human RANKL Cytokine (Chain A) + Osteoprotegerin Decoy Receptor (Chain Z)", "title": "39 · Human RANKL–OPG (3URF)", "cats": ["all", "organ"], "kw": "2.70 Å Human RANKL–OPG Interface & Mandatory Zoledronate Consolidation After Denosumab Tyr241–Glu95 = 2.487 Å Arg284–Glu58 = 2.715 Å MVF: 9.8% → 1.6%/yr Denosumab Bridge G76"}, {"n": 40, "key": "1atk", "pdb": "1ATK", "btn": "40 · Human Cathepsin K + E-64 (1ATK)", "tag": "PDB: 1ATK · 2.20 Å X-Ray · Human Osteoclast Cathepsin K + Covalent Epoxide Inhibitor E-64 (E64 216)", "title": "40 · Human Cathepsin K + E-64 (1ATK)", "cats": ["all", "organ"], "kw": "2.20 Å Human Cathepsin K Cys25–His162 Thiolate–Imidazolium Collagenase Dyad Cys25–E64 = 1.797 Å His162–E64 = 2.953 Å 0 mSv ³¹P–¹H UTE T2D OR = 9.22× G74"}, {"n": 41, "key": "5c6b", "pdb": "5C6B", "btn": "41 · Prefusion RSV F SC-TM (5C6B)", "tag": "PDB: 5C6B · 2.40 Å X-Ray · Prefusion-Stabilized RSV Fusion Glycoprotein SC-TM (Chain F · Site Zero)", "title": "41 · Prefusion RSV F SC-TM (5C6B)", "cats": ["all", "pathogen"], "kw": "2.40 Å Prefusion RSV F Site-Zero Disulfide & Proline Clamp (Maternal ≥28w & 75+ Vaccine) Cys69–212 = 2.033 Å Cys37–439 = 2.025 Å Older VE = 82.6% Maternal ≥28w G77"}, {"n": 42, "key": "3fjt", "pdb": "3FJT", "btn": "42 · Human IgG1-Fc YTE (3FJT)", "tag": "PDB: 3FJT · 2.50 Å X-Ray · Human IgG1-Fc YTE Variant (M252Y/S254T/T256E · Extended Nirsevimab Half-Life)", "title": "42 · Human IgG1-Fc YTE (3FJT)", "cats": ["all", "pathogen"], "kw": "2.50 Å Human IgG1-Fc YTE pH 6.0→7.4 His310/His435 Endosomal FcRn Salvage Switch Cys261–321 = 2.013 Å Kd(pH 6) = 18.9 nM Nirsevimab t½ = 69.4 d <32w Preterm G78"}, {"n": 43, "key": "4xr8", "pdb": "4XR8", "btn": "43 · HPV16 E6 + Human p53 (4XR8)", "tag": "PDB: 4XR8 · 2.25 Å X-Ray · High-Risk HPV16 E6 [Zn²⁺]₂ Oncoprotein Bound to Human Tumor Suppressor p53", "title": "43 · HPV16 E6 + Human p53 (4XR8)", "cats": ["all", "pathogen"], "kw": "2.25 Å HPV16 E6 Bis-Zinc Finger Interface Hijacking Human p53 (NHS 2040 Cervical Elimination) Cys106–Zn = 2.080 Å Arg8–Gln104 = 2.476 Å HPV VLP VE = 87.2% NHS 2040 Cytology G79"}, {"n": 44, "key": "1ipc", "pdb": "1IPC", "btn": "44 · Human eIF4E + m⁷GTP (1IPC)", "tag": "PDB: 1IPC · 2.00 Å X-Ray · Human Translation Initiation Factor eIF4E + m⁷GTP 5'-mRNA Cap (MGP 1000)", "title": "44 · Human eIF4E + m⁷GTP (1IPC)", "cats": ["all", "pathogen"], "kw": "2.00 Å Human eIF4E Trp56···m⁷GTP⁺···Trp102 Quantum Double-Indole Cation–π Sandwich Trp56–Cap = 3.593 Å Trp102–Cap = 3.886 Å ΔG_QM = −9.42 kcal 73.9% Missed by MM"}, {"n": 45, "key": "4r07", "pdb": "4R07", "btn": "45 · Human TLR8 + Uridine (4R07)", "tag": "PDB: 4R07 · 2.00 Å X-Ray · Human Endosomal Toll-Like Receptor 8 + Uridine (URI 901) & ssRNA (UCG 902)", "title": "45 · Human TLR8 + Uridine (4R07)", "cats": ["all", "pathogen"], "kw": "2.00 Å Human TLR8 Site-1 Phe405/Arg429 Uridine Sensor Evaded by N1-Methylpseudouridine (m1Ψ) Phe405–URI = 3.667 Å Arg429–O4 = 2.912 Å −93.4% NF-κB Surge 2.71× m1Ψ Half-Life"}, {"n": 46, "key": "2b3y", "pdb": "2B3Y", "btn": "46 · Human IRP1 [4Fe-4S]²⁺ (2B3Y)", "tag": "PDB: 2B3Y · 1.85 Å X-Ray · Human Iron Regulatory Protein 1 (IRP1 / Cytosolic Aconitase) + [4Fe-4S]²⁺ (SF4 1000)", "title": "46 · Human IRP1 [4Fe-4S]²⁺ (2B3Y)", "cats": ["all", "gateg4"], "kw": "1.85 Å Human IRP1 [4Fe-4S]²⁺ Cubane Spin Ladder & Unligated FE4 Labile Iron Sensor Mean Fe–Fe = 2.700 Å FE1–Cys437 = 2.367 Å ΔE₀₁ = 390 cm⁻¹ ⟨S²⟩₀ = 3.8e−16"}, {"n": 47, "key": "3h0t", "pdb": "3H0T", "btn": "47 · Human Hepcidin-25 (3H0T)", "tag": "PDB: 3H0T · 1.89 Å X-Ray · Human Hepcidin-25 Iron-Regulatory Hormone (Chain C · 4-Disulfide β-Hairpin)", "title": "47 · Human Hepcidin-25 (3H0T)", "cats": ["all", "organ"], "kw": "1.89 Å Human Hepcidin-25 Disulfide Hormone Gating 24h Ferroportin Degradation (Stoffel Q48H) Cys7–23 = 2.039 Å Cys14–22 = 2.028 Å Q48H ⁵⁷Fe = 21.8% −51.7% GI Drop-Out"}, {"n": 48, "key": "1gwr", "pdb": "1GWR", "btn": "48 · Human ERα + Estradiol LBHB (1GWR)", "tag": "PDB: 1GWR · 2.40 Å X-Ray · Human Estrogen Receptor α (ERα) + 17β-Estradiol (EST 600) + TIF2 Coactivator", "title": "48 · Human ERα + Estradiol LBHB (1GWR)", "cats": ["all", "organ"], "kw": "2.40 Å Human ERα + 17β-Estradiol Ultra-Short 2.399 Å Glu353 LBHB (NICE NG23 Transdermal HRT) Glu353 LBHB = 2.399 Å His524–O17 = 2.946 Å Transdermal OR = 0.93 Oral VTE OR = 1.58"}, {"n": 49, "key": "6hlp", "pdb": "6HLP", "btn": "49 · Human Neurokinin Receptor (6HLP)", "tag": "PDB: 6HLP · 2.20 Å X-Ray · Human Neurokinin Receptor + Halogenated Antagonist Netupitant (GAW 1501)", "title": "49 · Human Neurokinin Receptor (6HLP)", "cats": ["all", "organ"], "kw": "2.20 Å Human Neurokinin Pocket & Politzer–Clark σ-Hole Electrostatics (NICE TA1143 VMS Care) F28–Asn89 = 3.015 Å QM 180° = −3.77 kcal SKYLIGHT −63.0% VMS MHRA ALT<3× G82"}, {"n": 50, "key": "5ikr", "pdb": "5IKR", "btn": "50 · Human COX-2 + Mefenamic (5IKR)", "tag": "PDB: 5IKR · 2.34 Å X-Ray · Human Cyclooxygenase-2 (COX-2) + Mefenamic Acid (ID8 601 · 50th PDB Milestone)", "title": "50 · Human COX-2 + Mefenamic (5IKR)", "cats": ["all", "organ"], "kw": "2.34 Å Human COX-2 + Mefenamic Acid Catalytic H-Bond Network (NICE NG88 HMB & Jess's Rule) Ser530–ID8 = 2.775 Å Tyr385–ID8 = 2.819 Å LBHB φ_D/H = 0.3385 TA1057 74.5% G84"}, {"n": 51, "key": "4afg", "pdb": "4AFG", "btn": "51 · nAChR AChBP + Varenicline (4AFG)", "tag": "PDB: 4AFG · 2.00 Å X-Ray · Nicotinic AChBP + Varenicline (QMR · Boys–Bernardi Ghost-Orbital CP-MP2)", "title": "51 · nAChR AChBP + Varenicline (4AFG)", "cats": ["all", "organ"], "kw": "2.00 Å Nicotinic Receptor Homolog + Varenicline TrpB Cation–π & Carbonyl Cage (NICE NG209 Cytisine / Varenicline) N02–Trp153 = 2.743 Å δ_BSSE = +1.85 kcal Cytisine OR = 3.29 CYP1A2 1.82× G85"}, {"n": 52, "key": "4ejj", "pdb": "4EJJ", "btn": "52 · Human CYP2A6 + Nicotine (4EJJ)", "tag": "PDB: 4EJJ · 2.30 Å X-Ray · Human Cytochrome P450 2A6 + (S)-Nicotine (HEM + NCT · Compound I FTQC Target)", "title": "52 · Human CYP2A6 + Nicotine (4EJJ)", "cats": ["all", "pgx"], "kw": "2.30 Å Human CYP2A6 + (S)-Nicotine Heme C–H Hydroxylation & (30e, 28o) FTQC Frontier FE–NCT:C8 = 2.340 Å Eckart KIE = 6.209 NMR OR = 2.17× 19.95 PiB FTQC"}, {"n": 53, "key": "1o01", "pdb": "1O01", "btn": "53 · Human ALDH2 + NAD⁺ (1O01)", "tag": "PDB: 1O01 · 2.15 Å X-Ray · Human Mitochondrial ALDH2 + NAD⁺ + Aldehyde (rs671 ALDH2*2 Oncology)", "title": "53 · Human ALDH2 + NAD⁺ (1O01)", "cats": ["all", "pgx"], "kw": "2.15 Å Human Mitochondrial ALDH2 Hydride Transfer & ALDH2*2 (rs671) Cancer Prevention OC1–Cys302 = 2.952 Å Eckart KIE = 2.201 ALDH2*2 OR = 12.5× Flush-Mask Veto G88"}, {"n": 54, "key": "3mos", "pdb": "3MOS", "btn": "54 · Human Transketolase + ThDP (3MOS)", "tag": "PDB: 3MOS · 1.75 Å X-Ray · Human Transketolase + Thiamine Diphosphate (TPP + Ca²⁺ · NICE CG100 Pabrinex)", "title": "54 · Human Transketolase + ThDP (3MOS)", "cats": ["all", "organ"], "kw": "1.75 Å Human Transketolase + ThDP Cofactor Anchor & Non-Commuting [U_Dextrose, U_Thiamine] Wernicke Gate TPP–Ca²⁺ = 2.150 Å ||[U_D,U_T]|| = 1.315 Pabrinex 96.6% Safe Acamprosate RR 0.86"}, {"n": 55, "key": "4n6h", "pdb": "4N6H", "btn": "55 · Human Opioid 7TM + Na⁺ (4N6H)", "tag": "PDB: 4N6H · 1.80 Å X-Ray · Human Opioid 7TM Receptor + Morphinan Antagonist + Allosteric Na⁺ (55th PDB)", "title": "55 · Human Opioid 7TM + Na⁺ (4N6H)", "cats": ["all", "organ"], "kw": "1.80 Å Human Opioid 7TM Antagonist Salt-Bridge & Feshbach Nitazene Naloxone Residence Shield EJ4–Asp128 = 2.872 Å Na⁺–Asp95 = 2.240 Å Nitazene τ = 34.25m Rebound @ 70m G87"}, {"n": 56, "key": "6i9a", "pdb": "6I9A", "btn": "56 · P. gingivalis Gingipain K (6I9A)", "tag": "PDB: 6I9A · 1.20 Å X-Ray · P. gingivalis Lys-Gingipain K + Peptidic Inhibitor + Ca²⁺ (56th PDB)", "title": "56 · P. gingivalis Gingipain K (6I9A)", "cats": ["all", "pathogen"], "kw": "1.20 Å P. gingivalis Gingipain K Cys477 Active Site & Relativistic Ag⁺ 38% SDF / NICE NG28 Care H8E–Cys477 = 2.004 Å Ag⁺ SFX2C -93.25 kcal 38% SDF = 81% Arrest NG28 HbA1c -0.40%"}, {"n": 57, "key": "3iox", "pdb": "3IOX", "btn": "57 · S. mutans AgI/II Enamel (3IOX)", "tag": "PDB: 3IOX · 1.80 Å X-Ray · S. mutans Adhesin P1 (AgI/II) + Structural Ca²⁺ (57th PDB)", "title": "57 · S. mutans AgI/II Enamel (3IOX)", "cats": ["all", "pathogen"], "kw": "1.80 Å Streptococcus mutans AgI/II Enamel Pellicle Adhesin & Periodic Bloch-Ewald Fluorapatite Shield Ca²⁺–Ser697 = 2.149 Å Ewald Err 2.84e-14 eV Fluorapatite pH 4.50 10× Enamel Acid Shield"}, {"n": 58, "key": "5wqc", "pdb": "5WQC", "btn": "58 · Human Orexin OX2R (5WQC)", "tag": "PDB: 5WQC · 1.96 Å X-Ray · Human Orexin-2 Receptor (OX2R) + Antagonist EMPA (58th PDB)", "title": "58 · Human Orexin OX2R (5WQC)", "cats": ["all", "organ"], "kw": "1.96 Å Human Orexin-2 Receptor (OX2R) Pocket & NICE TA922 Daridorexant Slow-Wave Glymphatic Rescue 7MA–Ser321 = 3.353 Å TA922 WASO -18.4 min 2.0× N3 Glymphatics CYP3A4 4.2× Veto G90"}, {"n": 59, "key": "2g19", "pdb": "2G19", "btn": "59 · Human PHD2 + Fe²⁺ (2G19)", "tag": "PDB: 2G19 · 1.70 Å X-Ray · Human Hypoxia Sensor PHD2 + Non-Heme Fe²⁺ Facial Triad (59th PDB)", "title": "59 · Human PHD2 + Fe²⁺ (2G19)", "cats": ["all", "gateg4"], "kw": "1.70 Å Human PHD2 Non-Heme Fe²⁺ Hypoxia Sensor, Floquet-Sambe OSA & ACQ Gate G4 (300.53 PiB) Fe²⁺–Asp315 = 2.172 Å Sambe Err 5.16e-14 Tirzepatide -23.8/h 300.53 PiB Gate G4"}, {"n": 60, "key": "6zho", "pdb": "6ZHO", "btn": "60 · Human CGRP + Gepant (6ZHO)", "tag": "PDB: 6ZHO · 1.60 Å X-Ray · Human CGRP Receptor Ectodomain (CLR–RAMP1) + Gepant Antagonist (60th PDB Milestone!)", "title": "60 · Human CGRP + Gepant (6ZHO)", "cats": ["all", "organ"], "kw": "Historic 60th PDB! 1.60 Å Human CGRP CLR–RAMP1 + Gepant: Pulay Forces & Casimir-Polder Dispersion QLQ–Asp1071 = 2.688 Å Pulay Err 2.61e-11 C₆ = 345.17 au 0% Coronary Spasm G91"}, {"n": 61, "key": "2h79", "pdb": "2H79", "btn": "61 · Human TRα + T3 (2H79)", "tag": "PDB: 2H79 · 1.87 Å X-Ray · Human Thyroid Hormone Receptor α (TRα) + Active T3 (61st PDB)", "title": "61 · Human TRα + T3 (2H79)", "cats": ["all", "organ"], "kw": "1.87 Å Human Thyroid Hormone Receptor α (TRα) + T3 Pocket, Halogen Bonding & NICE NG145 / TRUST Care T3–His381 = 2.772 Å I1–Phe218 = 3.054 Å ≥4h LT4 Abs. = 100% TRUST Elderly Shield G93"}, {"n": 62, "key": "4tr3", "pdb": "4TR3", "btn": "62 · Mammalian DIO3 Deiodinase (4TR3)", "tag": "PDB: 4TR3 · 1.90 Å X-Ray · Mammalian Iodothyronine Deiodinase 3 (DIO3) Catalytic Domain (62nd PDB)", "title": "62 · Mammalian DIO3 Deiodinase (4TR3)", "cats": ["all", "organ"], "kw": "1.90 Å Mammalian DIO3 Deiodinase: Löwdin S⁻¹/², Pimentel–Rundle 3c–4e [Se···I···C]⁻ & 98e SFX2C-1e Cys170–Phe258 = 3.574 Å Löwdin D = 0.3986 W_CI 0.984 → 0.314 98e SFX2C -150.25 Ha"}, {"n": 63, "key": "3bdj", "pdb": "3BDJ", "btn": "63 · XOR + Oxypurinol Gout (3BDJ)", "tag": "PDB: 3BDJ · 2.00 Å X-Ray · Xanthine Oxidoreductase (XOR) + Covalent Oxypurinol + [2Fe-2S]₂ + FAD (63rd PDB)", "title": "63 · XOR + Oxypurinol Gout (3BDJ)", "cats": ["all", "gateg4", "pgx"], "kw": "2.00 Å Xanthine Oxidoreductase + Covalent Oxypurinol: Schrieffer–Wolff Wire, NG219 Gout & 4,548 PiB Gate G4 Mo1–Oxypurinol = 2.280 Å SW Err = 6.69e-15 NG219 ULT = 95.0% 4,548.07 PiB Gate G4"}, {"n": 64, "key": "6zja", "pdb": "6ZJA", "btn": "64 · H. pylori [Ni²⁺]₂ Urease (6ZJA)", "tag": "PDB: 6ZJA · 2.00 Å Cryo-EM · Helicobacter pylori Dinuclear [Ni²⁺]₂ Urease + Inhibitor DJM (64th PDB)", "title": "64 · H. pylori [Ni²⁺]₂ Urease (6ZJA)", "cats": ["all", "gateg4", "pathogen"], "kw": "2.00 Å H. pylori Dinuclear [Ni²⁺]₂ Urease: Fukui–Parr–Yang Catalysis, Gastric Cancer Prevention & 14d UBT Gate Ni601–Ni602 = 3.510 Å Fukui Δf_C = +0.964 Gastric Cancer RR=0.54 NG12 2WW & 14d UBT G95"}, {"n": 65, "key": "1qrp", "pdb": "1QRP", "btn": "65 · Human Pepsin 3A (1QRP)", "tag": "PDB: 1QRP · 1.96 Å X-Ray · Human Gastric Pepsin 3A + Transition-State Analog HH0 (65th PDB Milestone!)", "title": "65 · Human Pepsin 3A (1QRP)", "cats": ["all", "organ"], "kw": "65th PDB Milestone! 1.96 Å Human Gastric Pepsin 3A, Acid-Activated PPI Δf_S & Clopidogrel Lansoprazole Care HH0–Asp32 = 2.455 Å PPI Δf_S = +0.9225 Ulcer Rebleed 6.7% 65th PDB · CYP2C19 G96"}, {"n": 66, "key": "1yki", "pdb": "1YKI", "btn": "66 · E. coli NfsB + Nitrofuran (1YKI)", "tag": "PDB: 1YKI · 1.70 Å X-Ray · E. coli Nitroreductase NfsB + FMN + Nitrofurazone (#66 PDB)", "title": "66 · E. coli NfsB + Nitrofuran (1YKI)", "cats": ["all", "pathogen"], "kw": "1.70 Å E. coli NfsB + FMN + Nitrofurazone: Marcus–Jortner Vibronic Rescue & NHS Pharmacy First UTI Cure NFZ–FMN = 2.862 Å Jortner 1,140.3× Rescue UTI Cure 70.0% (JAMA) eGFR ≥45 & MTX Gate G97"}, {"n": 67, "key": "4av5", "pdb": "4AV5", "btn": "67 · UPEC FimH + Mannoside (4AV5)", "tag": "PDB: 4AV5 · 1.40 Å X-Ray · Uropathogenic E. coli FimH Adhesin + Biphenyl Mannoside FYZ (#67 PDB)", "title": "67 · UPEC FimH + Mannoside (4AV5)", "cats": ["all", "pathogen"], "kw": "1.40 Å UPEC FimH Lectin + Mannoside FYZ: Tyrosine-Gate Anti-Adhesion & NICE NG112 Recurrent UTI Stewardship FYZ–Asp54 = 2.526 Å 1.40 Å Resolution Tyr48/Tyr137 π-Gate NICE NG112 Anti-Adhesion"}, {"n": 68, "key": "6bc9", "pdb": "6BC9", "btn": "68 · Neutron hCA II + Dorzolamide! (6BC9)", "tag": "PDB: 6BC9 · 1.80 Å Joint X-Ray/Neutron! · Human Carbonic Anhydrase II + Zn²⁺ + Dorzolamide (#68 PDB)", "title": "68 · Neutron hCA II + Dorzolamide! (6BC9)", "cats": ["all", "gateg4"], "kw": "First Neutron Structure! 1.80 Å Human CA II + Dorzolamide, UK LiGHT SLT & 69,028 PiB Gate G4 Zn–ETS:N13 = 1.985 Å Neutron DN31 = 1.841 Å 69,028 PiB Gate G4 LiGHT 74.2% Drop-Free"}, {"n": 69, "key": "3kvc", "pdb": "3KVC", "btn": "69 · Retinal RPE65 + Fe²⁺ (3KVC)", "tag": "PDB: 3KVC · 1.90 Å X-Ray · Retinal Pigment Epithelium Isomerohydrolase RPE65 + Fe²⁺ (#69 PDB)", "title": "69 · Retinal RPE65 + Fe²⁺ (3KVC)", "cats": ["all", "organ"], "kw": "1.90 Å Retinal RPE65 + 4-His Fe²⁺: Dexter e⁻²ᴿ/ᴸ Macular Triplet Quenching & NICE NG82 AMD Sight-Loss Shield Fe²⁺–His313 = 2.103 Å PPP T₁ = 2.639 eV AREDS2 HR = 0.68 NG82 ≤14d Wet AMD G98"}, {"n": 70, "key": "1k4c", "pdb": "1K4C", "btn": "70 · Nobel KcsA Filter #70! (1K4C)", "tag": "PDB: 1K4C · 2.00 Å X-Ray · MacKinnon Nobel KcsA 4-Site S1–S4 Selectivity Filter (Historic 70th PDB!)", "title": "70 · Nobel KcsA Filter #70! (1K4C)", "cats": ["all", "organ"], "kw": "Historic 70th PDB Milestone! 2.00 Å Nobel KcsA Selectivity Filter, Landauer–Büttiker NEGF & G1–G100 Epilepsy Safety K3003–Thr75 = 2.699 Å -78.48% 60 Hz NEGF Block SANAD II 1.403 QALYs 70th PDB! & G100 Century!"}, {"n": 71, "key": "1fqg", "pdb": "1FQG", "btn": "71 · Penicillin G + PBP/TEM-1 (1FQG)", "tag": "PDB: 1FQG · 1.70 Å X-Ray · Covalent Ring-Opened Penicillin G Acyl-Enzyme (#71 PDB)", "title": "71 · Penicillin G + PBP/TEM-1 (1FQG)", "cats": ["all", "pathogen"], "kw": "1.70 Å Covalent Penicillin G Acyl-Enzyme: Löwdin 1-RDM, Weinhold NBO Quenching (-65.45%) & 7/7 NHS Pharmacy First + PALACE PNM:C7–Ser70 = 1.375 Å -65.45% NBO Quench PALACE 99.5% Safe 7/7 Pharmacy First G101"}, {"n": 72, "key": "2ki5", "pdb": "2KI5", "btn": "72 · HSV-1 TK + Aciclovir (2KI5)", "tag": "PDB: 2KI5 · 1.90 Å X-Ray · HSV-1 Thymidine Kinase + Aciclovir (#72 PDB)", "title": "72 · HSV-1 TK + Aciclovir (2KI5)", "cats": ["all", "pathogen"], "kw": "1.90 Å HSV-1 Thymidine Kinase + Aciclovir: Selective Viral Recognition, Shingles ≤ 72h & Hutchinson's HZO Blindness Veto AC2–Gln125 = 2.887 Å O6–Gln125 = 3.006 Å Shingles ≤ 72h PGD Hutchinson HZO Veto G101"}, {"n": 73, "key": "9gns", "pdb": "9GNS", "btn": "73 · Human AADC + Carbidopa (9GNS)", "tag": "PDB: 9GNS · 1.93 Å X-Ray · Human Holo AADC + Covalent PLP–Carbidopa (#73 PDB)", "title": "73 · Human AADC + Carbidopa (9GNS)", "cats": ["all", "organ"], "kw": "1.93 Å Human DOPA Decarboxylase + PLP–Carbidopa: Dunathan sin²φ Law & NICE NG71 Parkinson's 'Get It On Time' Carbidopa–PLP = 1.428 Å Dunathan R² = 1.0000 PD MED 2.0% vs 28% ≤ 30m On-Time G102"}, {"n": 74, "key": "3bwm", "pdb": "3BWM", "btn": "74 · Human S-COMT + Mg²⁺ (3BWM)", "tag": "PDB: 3BWM · 1.98 Å X-Ray · Human S-COMT + Mg²⁺ + SAM + DNC (#74 PDB)", "title": "74 · Human S-COMT + Mg²⁺ (3BWM)", "cats": ["all", "organ"], "kw": "1.98 Å Human S-COMT + Octahedral Mg²⁺: Warshel–Levitt Polarizable QM/MM (-23.17 kcal/mol) & BIPARK-I Opicapone DNC:O1–Mg²⁺ = 2.134 Å QM/MM -23.17 kcal/mol HF Err 3.63e-12 eV/Å Opicapone -116.8m OFF"}, {"n": 75, "key": "6wr1", "pdb": "6WR1", "btn": "75 · CYP17A1 + Abiraterone #75 (6WR1)", "tag": "PDB: 6WR1 · 1.85 Å X-Ray · Human CYP17A1 + Heme + Abiraterone (Historic 75th PDB! & >1 ZiB Gate G4!)", "title": "75 · CYP17A1 + Abiraterone #75 (6WR1)", "cats": ["all", "gateg4", "pgx"], "kw": "Historic 75th PDB & First > 1.00 ZiB Gate G4 Target! 1.85 Å Human CYP17A1 + Abiraterone, STAMPEDE & MHRA Finasteride AER:N22–FE = 2.366 Å 1.0018 ZiB Gate G4! STAMPEDE HR = 0.63 75th PDB Milestone!"}, {"n": 76, "key": "1dnu", "pdb": "1DNU", "btn": "76 · Human MPO Sulfonium-Heme 15.3 ZiB! (1DNU)", "tag": "PDB: 1DNU · 1.85 Å X-Ray · Human Neutrophil Myeloperoxidase + Sulfonium-Heme (15.2802 ZiB Gate G4!)", "title": "76 · Human MPO Sulfonium-Heme 15.3 ZiB! (1DNU)", "cats": ["all", "gateg4"], "kw": "15.2802 ZiB (40e, 38o) Gate G4 Frontier! 1.85 Å Human Myeloperoxidase Sulfonium-Heme & NICE NG253/NG240 Sepsis/Meningitis Met243–HEM = 1.629 Å 15.2802 ZiB Gate G4! de Gans RR = 0.48 SKQD -52.78% G105"}, {"n": 77, "key": "4mpw", "pdb": "4MPW", "btn": "77 · Mast-Cell β-Tryptase + 2AJ (4MPW)", "tag": "PDB: 4MPW · 1.95 Å X-Ray · Human Mast-Cell β-Tryptase + Inhibitor 2AJ (NICE CG134 IM Adrenaline)", "title": "77 · Mast-Cell β-Tryptase + 2AJ (4MPW)", "cats": ["all", "organ"], "kw": "1.95 Å Human Mast-Cell β-Tryptase, NICE CG134 500 mcg IM Thigh Adrenaline & Supine Posture Shield (Rule G105) 2AJ–Ser219 = 2.816 Å 500 mcg IM Thigh! Supine Legs Up 2 AAIs G105"}, {"n": 78, "key": "1u72", "pdb": "1U72", "btn": "78 · Human DHFR + Methotrexate (1U72)", "tag": "PDB: 1U72 · 1.90 Å X-Ray · Human DHFR + NADPH + Inverted Methotrexate (NHS Never-Event Weekly MTX!)", "title": "78 · Human DHFR + Methotrexate (1U72)", "cats": ["all", "pgx"], "kw": "1.90 Å Human DHFR + Inverted Methotrexate: SSH–Zak Chiral Solitons & NHS Never-Event Weekly Oral MTX Shield MTX:N1–Glu30 = 2.935 Å PySCF +3.27 kcal/mol SSH γ_Zak = π Weekly MTX G106!"}, {"n": 79, "key": "4ggf", "pdb": "4GGF", "btn": "79 · Human Calprotectin + Mn²⁺ (4GGF)", "tag": "PDB: 4GGF · 1.60 Å X-Ray · Human Neutrophil Calprotectin (S100A8/S100A9) + Hexa-His Mn²⁺ (NICE DG11 & PANTS)", "title": "79 · Human Calprotectin + Mn²⁺ (4GGF)", "cats": ["all", "organ"], "kw": "1.60 Å Human Calprotectin + Mn²⁺ Nutritional Immunity, NICE DG11 Primary-Care Triage & UK Exeter PANTS IBD Mn201–His103 = 2.206 Å PANTS HR = 1.90 SONIC 56.8% Remis. 1.60 Å DG11 G106"}, {"n": 80, "key": "10qv", "pdb": "10QV", "btn": "80 · Human NQO1 + (S)-Warfarin #80! (10QV)", "tag": "PDB: 10QV · 1.90 Å X-Ray (2026!) · Human NQO1 + FAD + (S)-Warfarin (Historic 80th PDB! & Wigner–Moyal)", "title": "80 · Human NQO1 + (S)-Warfarin #80! (10QV)", "cats": ["all", "pgx"], "kw": "Historic 80th PDB (2026)! 1.90 Å Human NQO1 + FAD + (S)-Warfarin, Wigner Phase Space & Valve/APS/EU-PACT Safety SWF–FAD = 3.170 Å 80th PDB Milestone! TRAPS 19% vs 3% EU-PACT 67.4% TTR"}, {"n": 81, "key": "1o86", "pdb": "1O86", "btn": "81 · Human ACE + Lisinopril (1O86)", "tag": "PDB: 1O86 · 2.00 Å X-Ray · Human ACE + Lisinopril + Zn²⁺ (#81 · Closed-Shell 3d¹⁰ & BNF 36h ARNI Rule)", "title": "81 · Human ACE + Lisinopril (1O86)", "cats": ["all", "organ"], "kw": "2.00 Å Human Angiotensin-Converting Enzyme (ACE) + Lisinopril + Zn²⁺: Closed-Shell CQRS = (0, 9) & STRONG-HF Washout LPR–Zn²⁺ = 2.141 Å 3d¹⁰ CQRS = (0, 9) ≥ 36h ARNI Washout STRONG-HF 15.2%"}, {"n": 82, "key": "4oyn", "pdb": "4OYN", "btn": "82 · Heart H-Ferritin 233.6 ZiB! (4OYN)", "tag": "PDB: 4OYN · 1.43 Å X-Ray · Human Heart H-Ferritin Dinuclear Ferroxidase (#82 · 233.58 ZiB ACQ Gate G4!)", "title": "82 · Heart H-Ferritin 233.6 ZiB! (4OYN)", "cats": ["all", "gateg4"], "kw": "1.43 Å Human Heart H-Ferritin (FTH1) Polynuclear Oxo-Iron: 233.5788 ZiB (108L) Gate G4 & UK IRONMAN IV Iron Fe–Glu62 = 2.052 Å 233.58 ZiB (108L)! IRONMAN RR = 0.82 DAPA/DELIVER SGLT2i"}, {"n": 83, "key": "1tbf", "pdb": "1TBF", "btn": "83 · Human PDE5A + Sildenafil 1.30 Å (1TBF)", "tag": "PDB: 1TBF · 1.30 Å Atomic X-Ray · Human PDE5A + Sildenafil (#83 · Gln817 Switch & Nitrate/Riociguat Veto)", "title": "83 · Human PDE5A + Sildenafil 1.30 Å (1TBF)", "cats": ["all", "organ"], "kw": "1.30 Å Human Phosphodiesterase-5A (PDE5A1) + Sildenafil: Gln817 Nucleotide Switch & BNF cGMP Syncope Shield VIA–Gln817 = 2.835 Å 1.30 Å Atomic Res! 0.158 eV cGMP Match Zero PDE5i+GTN Harms"}, {"n": 84, "key": "1ijb", "pdb": "1IJB", "btn": "84 · Human VWF A1 Shear Sensor (1IJB)", "tag": "PDB: 1IJB · 1.80 Å X-Ray · Human von Willebrand Factor A1 (#84 · Carleman QLBM & Valve/oHCM Shear)", "title": "84 · Human VWF A1 Shear Sensor (1IJB)", "cats": ["all", "organ"], "kw": "1.80 Å Human von Willebrand Factor (VWF) A1 Mechanosensor: Carleman D2Q9 QLBM & High-Shear Platelet Capture Cys509–695 = 2.035 Å 582.38× Carleman Cut EXPLORER-HCM 37% NG106 ≤ 2wk Echo"}, {"n": 85, "key": "1ppb", "pdb": "1PPB", "btn": "85 · Human α-Thrombin + PPACK #85! (1PPB)", "tag": "PDB: 1PPB · 1.92 Å X-Ray · Human α-Thrombin + PPACK (Historic 85th PDB! · 9q Q-SPH & RE-ALIGN Valve Safety)", "title": "85 · Human α-Thrombin + PPACK #85! (1PPB)", "cats": ["all", "organ"], "kw": "Historic 85th PDB! 1.92 Å Human α-Thrombin + PPACK: 9q Swap-Test Q-SPH Hinge Stasis & RE-ALIGN Warfarin Mandate Arg–Asp189 = 2.676 Å 85th PDB Milestone! 9q Q-SPH 1.11e-16 RE-ALIGN 5% vs 0%"}, {"n": 86, "key": "4d1p", "pdb": "4D1P", "btn": "86 · Human eNOS 3.49 YiB! (4D1P)", "tag": "PDB: 4D1P · 1.73 Å X-Ray · Human eNOS + Heme + BH₄ + Zn²⁺ (#86 · First Yobibyte 3.4938 YiB Gate G4!)", "title": "86 · Human eNOS 3.49 YiB! (4D1P)", "cats": ["all", "gateg4"], "kw": "First Yobibyte (3.4938 YiB)! 1.73 Å Dimeric Human eNOS: McLachlan VarQITE & NICE DG59 Stroke Equity Fe–Cys184 = 2.362 Å 3.4938 YiB (112L)! BH₄–Ser102 = 2.599 Å CHANCE-2 HR = 0.77"}, {"n": 87, "key": "2ab2", "pdb": "2AB2", "btn": "87 · Human MR + Spironolactone (2AB2)", "tag": "PDB: 2AB2 · 1.85 Å X-Ray · Human Mineralocorticoid Receptor + Spironolactone (#87 · UK PATHWAY-2 HTN)", "title": "87 · Human MR + Spironolactone (2AB2)", "cats": ["all", "organ"], "kw": "1.85 Å Human Mineralocorticoid Receptor (MR) + Spironolactone: UK PATHWAY-2 Resistant Hypertension SNL–Arg817 = 2.761 Å PATHWAY-2 -8.7 mmHg MW = 416.58 Da K⁺ ≤ 4.5–5.0 Gate"}, {"n": 88, "key": "3ccz", "pdb": "3CCZ", "btn": "88 · Human HMGCR + Atorvastatin (3CCZ)", "tag": "PDB: 3CCZ · 1.70 Å X-Ray · Human HMG-CoA Reductase + Atorvastatin (#88 · QFT-Free MLAE & NG238)", "title": "88 · Human HMGCR + Atorvastatin (3CCZ)", "cats": ["all", "pgx"], "kw": "1.70 Å Human HMG-CoA Reductase + Atorvastatin: QFT-Free MLAE Heisenberg Scaling & Statin Myopathy Shield 5HI–Ser684 = 2.553 Å MLAE Slope -0.9464 MW = 558.65 Da Zero Myopathy Harms"}, {"n": 89, "key": "6hl1", "pdb": "6HL1", "btn": "89 · Human FXR + MASH Agonist (6HL1)", "tag": "PDB: 6HL1 · 1.60 Å X-Ray · Human Farnesoid X Receptor + Agonist (#89 · Silent MASLD/MASH & DG34 ELF)", "title": "89 · Human FXR + MASH Agonist (6HL1)", "cats": ["all", "organ"], "kw": "1.60 Å Human FXR + Non-Steroidal Agonist: Intercepting Silent Normal-ALT MASLD Cirrhosis via ELF ≥ 10.51 JN3–Tyr369 = 2.666 Å DG34 ELF ≥ 10.51 MAESTRO-NASH 29.9% 1.60 Å Human FXR"}, {"n": 90, "key": "5j41", "pdb": "5J41", "btn": "90 · Human GSTP1 + GSH 1.19 Å #90! (5J41)", "tag": "PDB: 5J41 · 1.19 Å X-Ray · Human GSTP1 + Glutathione (Historic 90th PDB! · Szegedy Walk & UK SNAP 12h NAC)", "title": "90 · Human GSTP1 + GSH 1.19 Å #90! (5J41)", "cats": ["all", "pgx"], "kw": "Historic 90th PDB! 1.19 Å Atomic-Resolution Human GSTP1 + Glutathione: Szegedy Walks & UK SNAP 12h NAC GSH–Ser65 = 2.673 Å 90th PDB (1.19 Å!) Szegedy 25.69× Gap SNAP 2.0% vs 11.0%"}, {"n": 91, "key": "1dgf", "pdb": "1DGF", "btn": "91 · Human Catalase 53.61 YiB! (1DGF)", "tag": "PDB: 1DGF · 1.50 Å X-Ray · Human Erythrocyte Catalase + Heme + NADPH (#91 · 53.6096 YiB Low–Chuang Qubitization Gate G4!)", "title": "91 · Human Catalase 53.61 YiB! (1DGF)", "cats": ["all", "gateg4"], "kw": "First > 50 Yobibyte (53.6096 YiB) Gate G4! 1.50 Å Human Catalase + Heme + NADPH: NG203 CKD & Triple-Whammy AKI Fe–Tyr358 = 1.940 Å 53.6096 YiB (118L) TA877 HR = 0.82 AKI 3W HR = 1.82"}, {"n": 92, "key": "4al0", "pdb": "4AL0", "btn": "92 · Human mPGES-1 + GSH 1.16 Å (4AL0)", "tag": "PDB: 4AL0 · 1.16 Å X-Ray · Human Microsomal PGE₂ Synthase-1 (mPGES-1) + Glutathione (#92 · 1-Ancilla AQLS & NG193 / STOPPFall)", "title": "92 · Human mPGES-1 + GSH 1.16 Å (4AL0)", "cats": ["all", "organ"], "kw": "1.16 Å Atomic-Resolution Human mPGES-1 + Glutathione: 1-Ancilla Eigenpath AQLS, NG193 Pain & STOPPFall Falls GSH–Tyr117 = 2.592 Å 1.16 Å Human mPGES-1 Op+Gab aOR = 1.99 AQLS 99.9964%"}, {"n": 93, "key": "6esm", "pdb": "6ESM", "btn": "93 · Human MMP-9 + Zn²⁺ 1.104 Å (6ESM)", "tag": "PDB: 6ESM · 1.104 Å X-Ray · Human Matrix Metalloproteinase-9 (MMP-9) + Zn²⁺ + Ca²⁺ (#93 · NICE NG19 <24h MDFT Foot Shield)", "title": "93 · Human MMP-9 + Zn²⁺ 1.104 Å (6ESM)", "cats": ["all", "organ"], "kw": "1.104 Å Atomic-Resolution Human MMP-9 + Catalytic Zn²⁺: NHS £8.3B/yr Wounds, NG19 MDFT & Canagliflozin Shield Zn–His226 = 2.029 Å 1.104 Å Human MMP-9 CANVAS HR = 1.97 <24–48h NG19 MDFT"}, {"n": 94, "key": "6b1e", "pdb": "6B1E", "btn": "94 · Human DPP-4 + Vildagliptin (6B1E)", "tag": "PDB: 6B1E · 1.77 Å X-Ray · Human DPP-4 + Covalent Vildagliptin (#94 · NHS DiRECT 46% Remission & Frail NG28 Shield)", "title": "94 · Human DPP-4 + Vildagliptin (6B1E)", "cats": ["all", "organ"], "kw": "1.77 Å Human DPP-4 + Covalent Cyanopyrrolidine Vildagliptin: NHS DiRECT Remission & Frail Hypoglycaemia Shield LF7–Ser630 = 1.569 Å DiRECT 46.0% Remiss. PySCF Gap 15.63 eV NG28 Frail Shield"}, {"n": 95, "key": "1us0", "pdb": "1US0", "btn": "95 · Aldose Reductase 0.66 Å #95! (1US0)", "tag": "PDB: 1US0 · 0.66 Å SUB-ÅNGSTRÖM X-Ray! · Human Aldose Reductase + NADP⁺ + IDD594 (Historic 95th PDB! · NICE NG242 Sight Guard)", "title": "95 · Aldose Reductase 0.66 Å #95! (1US0)", "cats": ["all", "subangstrom"], "kw": "Historic 95th PDB & First Sub-Ångström (0.66 Å!) Human Structure: Aldose Reductase + IDD594 & NG242 Sight Guard 0.66 Å Sub-Ångström! LDT–His110 = 2.659 Å NG242 ‖[U,V]‖=1.145 95th PDB · #52!"}, {"n": 96, "key": "9fjt", "pdb": "9FJT", "btn": "96 · Human MAO-B + FAD 1.40 Å (9FJT)", "tag": "PDB: 9FJT · 1.40 Å X-Ray (2025) · Human MAO-B + Covalent Cys397–FAD (#96 · GKSL Lindblad & NG222 Hyperbolic Taper)", "title": "96 · Human MAO-B + FAD 1.40 Å (9FJT)", "cats": ["all", "organ"], "kw": "96th PDB! 1.40 Å Human Monoamine Oxidase B + Covalent FAD: Serotonin Syndrome Veto & Hyperbolic SSRI Tapering FAD–Cys397 = 1.743 Å 76.92% SERT PET Choi λ_min = +0.0131 Rule G121 Safe"}, {"n": 97, "key": "1y93", "pdb": "1Y93", "btn": "97 · Human MMP-12 + Zn²⁺ 1.03 Å! (1Y93)", "tag": "PDB: 1Y93 · 1.03 Å Atomic X-Ray! · Human Macrophage Elastase MMP-12 + Zn²⁺ + Hydroxamate (#97 · NICE NG115 COPD)", "title": "97 · Human MMP-12 + Zn²⁺ 1.03 Å! (1Y93)", "cats": ["all", "organ"], "kw": "97th PDB! 1.03 Å Atomic-Resolution Human MMP-12 + Zn²⁺: Eosinophilic COPD Triple, Dupilumab & Pulmonary Rehab 1.03 Å Atomic Res! Zn–His218 = 2.026 Å IMPACT RR = 0.75 BOREAS RR = 0.70"}, {"n": 98, "key": "9e3s", "pdb": "9E3S", "btn": "98 · Human PPIA Cyclophilin 1.08 Å! (9E3S)", "tag": "PDB: 9E3S · 1.08 Å Atomic X-Ray! (2025) · Human Cyclophilin A (PPIA) + Macrocycle (#98 · NHS 2030 Opt-Out BBV & PrEP)", "title": "98 · Human PPIA Cyclophilin 1.08 Å! (9E3S)", "cats": ["all", "organ"], "kw": "98th PDB! 1.08 Å Human Cyclophilin A (HIV-1 Capsid Host Cofactor): 2030 Opt-Out ED BBV, PROUD PrEP & Ritonavir Shield 1.08 Å Atomic Res! BEA–Asn102 = 2.842 Å PROUD HR = 0.14 7.694× Shadows"}, {"n": 99, "key": "4a7u", "pdb": "4A7U", "btn": "99 · Cu₂Zn₂-SOD1 0.98 Å & 12.39 RiB #99! (4A7U)", "tag": "PDB: 4A7U · 0.98 Å SUB-ÅNGSTRÖM X-Ray! · Human Cu₂Zn₂-SOD1 + Ebselen (#99! · FIRST RONNIBYTE 12.3868 RiB DF Gate G4!)", "title": "99 · Cu₂Zn₂-SOD1 0.98 Å & 12.39 RiB #99! (4A7U)", "cats": ["all", "subangstrom", "gateg4"], "kw": "First Ronnibyte (12.3868 RiB > 2⁹⁰ B!) Gate G4 & 99th Sub-Ångström (0.98 Å!) PDB: Human Cu₂Zn₂-SOD1 & BTS Controlled O₂ 0.98 Å Sub-Ångström! 12.3868 RiB (128L!) 150.55× DF Cut BTS O₂ RR = 0.42"}, {"n": 100, "key": "6s2m", "pdb": "6S2M", "btn": "100 · Myelin P2 0.72 Å CENTENNIAL #100!! (6S2M)", "tag": "PDB: 6S2M · 0.72 Å SUB-ÅNGSTRÖM X-Ray!! · Human Myelin P2 + Palmitate (HISTORIC CENTENNIAL 100TH PDB!! · NICE NG247 B12)", "title": "100 · Myelin P2 0.72 Å CENTENNIAL #100!! (6S2M)", "cats": ["all", "subangstrom"], "kw": "HISTORIC CENTENNIAL 100TH PDB (0.72 Å Sub-Ångström!!): Human Peripheral Myelin P2 + Palmitate & NICE NG247 B12 Shield 0.72 Å #100!! PDB PLM–Tyr128 = 2.569 Å SLD-QFI F_Q = 64.0 Receipt #53!"}, {"n": 101, "key": "8tce", "pdb": "8TCE", "btn": "101 · Human Lp(a) Kringle IV-8 1.07 Å! (8TCE)", "tag": "PDB: 8TCE · 1.07 Å Atomic-Res X-Ray! · Human Lp(a) Kringle IV-8 + LY3353871 (#101 · Rectangular QSVT & CG71/LoDoCo2)", "title": "101 · Human Lp(a) Kringle IV-8 1.07 Å! (8TCE)", "cats": ["all", "organ"], "kw": "101st PDB (1.07 Å Atomic Resolution!): Human Lipoprotein(a) Kringle IV-8 + Oral Disruptor LY3353871 & Once-in-Lifetime Lp(a) 1.07 Å Atomic Res! HWF–Glu56 = 2.624 Å QSVT 1,450.5× LoDoCo2 HR = 0.69"}, {"n": 102, "key": "9hz3", "pdb": "9HZ3", "btn": "102 · Human PCSK9 + AZD0780 1.43 Å (9HZ3)", "tag": "PDB: 9HZ3 · 1.43 Å 2026 X-Ray · Human PCSK9 + Oral Inhibitor AZD0780 (#102 · NICE CG71 FH Cascade & TA733/FOURIER)", "title": "102 · Human PCSK9 + AZD0780 1.43 Å (9HZ3)", "cats": ["all", "organ"], "kw": "102nd PDB (1.43 Å 2026 Crystal): Human PCSK9 + Oral Small-Molecule AZD0780 & NICE CG71 FH DNA Cascade 1.43 Å 2026 PCSK9 IYR–Ala637 = 2.733 Å FOURIER HR = 0.80 MASS AAA RR = 0.58"}, {"n": 103, "key": "7h66", "pdb": "7H66", "btn": "103 · Mast-Cell Chymase 1.13 Å! LEAP (7H66)", "tag": "PDB: 7H66 · 1.13 Å 2026 Atomic-Res X-Ray! · Human Mast-Cell Chymase + Zn²⁺ (#103 · Child LEAP Peanut & School 2-AAI)", "title": "103 · Mast-Cell Chymase 1.13 Å! LEAP (7H66)", "cats": ["all", "organ"], "kw": "103rd PDB (1.13 Å Atomic Resolution!): Human Mast-Cell Chymase (CMA1) + Zn²⁺ & Child LEAP Oral Tolerance / 2-AAI 1.13 Å Atomic Res! Zn301–Glu77 = 1.981 Å LEAP RR = 0.19 274,895× Cone Cut"}, {"n": 104, "key": "7o6c", "pdb": "7O6C", "btn": "104 · FTMT Ferritin 2.88 QiB #104! (7O6C)", "tag": "PDB: 7O6C · 1.20 Å Atomic-Res X-Ray! · Human Mitochondrial Ferritin FTMT + Fe²⁺ (#104! · FIRST QUETTIBYTE 2.8785 QiB THC Gate G4!)", "title": "104 · FTMT Ferritin 2.88 QiB #104! (7O6C)", "cats": ["all", "gateg4"], "kw": "First Quettibyte (2.8785 QiB > 2¹⁰⁰ B!) Gate G4 & 104th PDB (1.20 Å!): Human Mitochondrial Ferritin FTMT & Surgical PREHAB 2.8785 QiB (138L!!) Fe²⁺–Glu62 = 1.983 Å 378.98× THC Cut PREHAB RR = 0.50"}, {"n": 105, "key": "5e7w", "pdb": "5E7W", "btn": "105 · 2Zn Insulin 0.95 Å #105!! (5E7W)", "tag": "PDB: 5E7W · 0.95 Å SUB-ÅNGSTRÖM X-Ray!! · Human Recombinant 2Zn Insulin (#105!! · UK ELSA / NG18 DKA & SGLT2i euDKA)", "title": "105 · 2Zn Insulin 0.95 Å #105!! (5E7W)", "cats": ["all", "subangstrom"], "kw": "105TH SUB-ÅNGSTRÖM PDB (0.95 Å!!): Human Recombinant 2Zn Insulin, UK ELSA / NG18 Paediatric DKA & SGLT2i euDKA Shield 0.95 Å #105!! PDB Zn100–HisB10 = 2.086 Å TN-10 HR = 0.41 Receipt #54!"}, {"n": 106, "key": "2jkh", "pdb": "2JKH", "btn": "106 · Factor Xa 1.25 Å COMPASS/EVRA (2JKH)", "tag": "PDB: 2JKH · 1.25 Å Atomic-Res X-Ray · Human Coagulation Factor Xa + Ca²⁺ (#106 · COMPASS PAD, EVRA & ABPI Shield)", "title": "106 · Factor Xa 1.25 Å COMPASS/EVRA (2JKH)", "cats": ["all", "organ"], "kw": "106th PDB (1.25 Å): Human Coagulation Factor Xa, COMPASS 2.5 mg Rivaroxaban, EVRA <2wk & ABPI Limb Salvage 1.25 Å #106 PDB Ca1245–Gln75 = 2.187 Å COMPASS HR = 0.76 Webb HR = 0.23 G132"}, {"n": 107, "key": "2hhj", "pdb": "2HHJ", "btn": "107 · Erythrocyte BPGM 1.50 Å MEED (2HHJ)", "tag": "PDB: 2HHJ · 1.50 Å X-Ray · Human Erythrocyte BPGM + 2,3-BPG + Phospho-His11 (#107 · LeDeR / STOMP & MEED Refeeding)", "title": "107 · Erythrocyte BPGM 1.50 Å MEED (2HHJ)", "cats": ["all", "organ"], "kw": "107th PDB (1.50 Å): Human Erythrocyte BPGM + 2,3-BPG, CKBG Exact KMS Gibbs & LeDeR / STOMP / MEED Shield 1.50 Å #107 PDB DG2–Glu89 = 2.406 Å CKBG KMS 3.46e-15 FREED RR = 0.532"}, {"n": 108, "key": "9iay", "pdb": "9IAY", "btn": "108 · Sub-Å KRAS 0.953 Å #108! (9IAY)", "tag": "PDB: 9IAY · 0.953 Å SUB-ÅNGSTRÖM X-Ray! · 2025 Human KRAS + GDP + Mg²⁺ + WYU (#108! · NHS TLHC & ADAURA)", "title": "108 · Sub-Å KRAS 0.953 Å #108! (9IAY)", "cats": ["all", "subangstrom"], "kw": "5th Sub-Ångström Human PDB (0.953 Å! · #108!): Human KRAS Switch-II Pocket, NHS TLHC Lung LDCT & ADAURA Shield 0.953 Å #108! Sub-Å Mg202–Ser17 = 2.081 Å ADAURA HR = 0.20 NELSON RR = 0.67"}, {"n": 109, "key": "2aeb", "pdb": "2AEB", "btn": "109 · ARG1 Mn₂ 688 QiB / 915L #109! (2AEB)", "tag": "PDB: 2AEB · 1.29 Å Atomic-Res X-Ray! · Human Binuclear Mn₂ Arginase-I (#109! · 688.36 QiB & 915L NEO Gate G4!)", "title": "109 · ARG1 Mn₂ 688 QiB / 915L #109! (2AEB)", "cats": ["all", "gateg4"], "kw": "Dual Post-Quettibyte Summit (688.36 QiB & 915L NEO! · #109!): 1.29 Å Homotrimeric Binuclear Mn₂ Human Arginase-I 688.36 QiB / 915L!! Mn2363–Asp124 = 2.073 Å 71.62× NEO Cut SKQD -40.02%"}, {"n": 110, "key": "3zsj", "pdb": "3ZSJ", "btn": "110 · Galectin-3 0.86 Å #110!! (3ZSJ)", "tag": "PDB: 3ZSJ · 0.86 Å SUB-ÅNGSTRÖM X-Ray!! · Colorectal Human Galectin-3 + Lactose (#110!! · FIT, DG27 Lynch & CAPP2)", "title": "110 · Galectin-3 0.86 Å #110!! (3ZSJ)", "cats": ["all", "subangstrom"], "kw": "110TH SUB-ÅNGSTRÖM PDB (0.86 Å!!): Human Colorectal Galectin-3, Age-50 FIT, Universal DG27 Lynch & CAPP2 Aspirin 0.86 Å #110!! PDB BGC1–Glu184 = 2.582 Å CAPP2 HR = 0.56 Receipt #55!"}, {"n": 111, "key": "7fxo", "pdb": "7FXO", "btn": "111 · FABP1 Bile Shuttle 1.30 Å (7FXO)", "tag": "PDB: 7FXO · 1.30 Å 2025 X-Ray · Human Enterohepatic Bile-Acid Carrier FABP1 (#111 · MTG71 FMT, GUS & TMAO)", "title": "111 · FABP1 Bile Shuttle 1.30 Å (7FXO)", "cats": ["all", "pgx", "pathogen"], "kw": "111th PDB (1.30 Å): Human Enterohepatic FABP1 Bile Shuttle, Anshu O(log M) Gibbs, MTG71 FMT & TMAO Shield 1.30 Å #111 PDB DMS201–Gly106 = 2.860 Å FMT 81.3%/93.8% PREPARE OR = 0.70"}, {"n": 112, "key": "7w2p", "pdb": "7W2P", "btn": "112 · SMN1 Tudor 1.15 Å SMA (7W2P)", "tag": "PDB: 7W2P · 1.15 Å Atomic X-Ray · Human SMN1 Tudor Domain + 8AI (#112 · Day-Zero NHS Generation Study SMA)", "title": "112 · SMN1 Tudor 1.15 Å SMA (7W2P)", "cats": ["all", "pgx"], "kw": "112th PDB (1.15 Å): Human Survival Motor Neuron SMN1 Aromatic Cage & Day-Zero Newborn WGS SMA Rescue 1.15 Å #112 PDB 8AI–Asn132 = 2.979 Å SPR1NT 100% NURTURE 86.7%"}, {"n": 113, "key": "4ezf", "pdb": "4EZF", "btn": "113 · MitoNEET 165kQiB #113! (4EZF)", "tag": "PDB: 4EZF · 1.19 Å X-Ray! · Homodimeric 2 × [2Fe-2S] Human MitoNEET (#113! · 165,329 QiB & 8,064q BB-qLDPC!)", "title": "113 · MitoNEET 165kQiB #113! (4EZF)", "cats": ["all", "gateg4"], "kw": "113th PDB (1.19 Å!): >165 Kilo-Quettibyte (165,329 QiB) 2×[2Fe-2S] MitoNEET, Bravyi BB-qLDPC & Circular NHSBT Blood 165,329 QiB · 8,064q!! FE2–His87 = 2.165 Å 12.68× BB-qLDPC 113,867 NHSBT Units"}, {"n": 114, "key": "2ppn", "pdb": "2PPN", "btn": "114 · FKBP12 0.92 Å #114! CYP3A5 (2PPN)", "tag": "PDB: 2PPN · 0.92 Å SUB-ÅNGSTRÖM X-Ray! · Human FKBP12 Tacrolimus Immunophilin (#114! · CPIC CYP3A5 Equity)", "title": "114 · FKBP12 0.92 Å #114! CYP3A5 (2PPN)", "cats": ["all", "subangstrom", "pgx"], "kw": "114th Sub-Ångström PDB (0.92 Å!): Human FKBP12 Immunophilin, CPIC CYP3A5*1 Tacrolimus Equity & Ritonavir Shield 0.92 Å #114! Sub-Å Asp37–Tyr26 = 2.563 Å CYP3A5 43.2% vs 29.1% 34.6× DDI Veto"}, {"n": 115, "key": "4o8h", "pdb": "4O8H", "btn": "115 · Cyclophilin D 0.85 Å #115!! (4O8H)", "tag": "PDB: 4O8H · 0.85 Å SUB-ÅNGSTRÖM X-Ray!! · Mitochondrial Cyclophilin D (#115!! · COPE / COMPARE Organ Perfusion)", "title": "115 · Cyclophilin D 0.85 Å #115!! (4O8H)", "cats": ["all", "subangstrom"], "kw": "115TH SUB-ÅNGSTRÖM PDB (0.85 Å!!): Human Mitochondrial Cyclophilin D, O(1) LOCC & COPE/COMPARE Organ Perfusion 0.85 Å #115!! PDB PEG–Gln63 = 2.757 Å COPE -50% Discard Receipt #56!"}, {"n": 116, "key": "5ugg", "pdb": "5UGG", "btn": "116 · Plasminogen TXA 1.20 Å (5UGG)", "tag": "PDB: 5UGG · 1.20 Å X-Ray (PMID 29296720) · Human Plasminogen + TXA Scaffold (#116 · WOMAN / CRASH-2/3 ≤3h)", "title": "116 · Plasminogen TXA 1.20 Å (5UGG)", "cats": ["all", "organ"], "kw": "116th PDB (1.20 Å): Human Plasminogen Serine Protease + TXA Scaffold, Petz Recovery & Golden-3h Haemostasis 1.20 Å #116 PDB 89M–Ser736 = 2.924 Å WOMAN ≤3h RR = 0.69 Rule G137"}, {"n": 117, "key": "2w72", "pdb": "2W72", "btn": "117 · 4×Heme HbA 39.86M-QiB #117! (2W72)", "tag": "PDB: 2W72 · 1.07 Å X-Ray! (PMID 19365817) · Tetrameric Human HbA 4×Heme (#117! · 39.86M-QiB Gate G4)", "title": "117 · 4×Heme HbA 39.86M-QiB #117! (2W72)", "cats": ["all", "gateg4", "pgx"], "kw": "117TH PDB (1.07 Å!): Cooperative 4×Heme Adult Haemoglobin HbA — 39.86M-QiB on 9,414 BB-qLDPC + Gidney MSC Qubits 1.07 Å! #117! PDB 39.86M QiB · 9,414q 15.63× FTQC Cut! Fe–His92 = 2.141 Å"}, {"n": 118, "key": "9mbi", "pdb": "9MBI", "btn": "118 · 2025 MTH1 + 8-oxo-dGTP 1.09 Å! (9MBI)", "tag": "PDB: 9MBI · 1.09 Å 2025 PNAS! (PMID 40674425) · Human MTH1 + Mn²⁺ + 8-oxo-dGTP (#118! · BRCA / OlympiA PARP1)", "title": "118 · 2025 MTH1 + 8-oxo-dGTP 1.09 Å! (9MBI)", "cats": ["all", "pgx", "organ"], "kw": "118th PDB (1.09 Å! · 2025 PNAS): Human MTH1 DNA-Repair Sanitiser + Mn²⁺ + 8-oxo-dGTP & BRCA OlympiA Shield 1.09 Å! 2025 PNAS Mn–Glu56 = 2.143 Å OlympiA HR = 0.58 Rule G138"}, {"n": 119, "key": "4tkb", "pdb": "4TKB", "btn": "119 · Heart H-FABP 0.86 Å #119!! (4TKB)", "tag": "PDB: 4TKB · 0.86 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 25491543) · Human Heart H-FABP (#119!! · ICI Myocarditis & SSaSS/Coeliac)", "title": "119 · Heart H-FABP 0.86 Å #119!! (4TKB)", "cats": ["all", "subangstrom", "organ"], "kw": "119TH SUB-ÅNGSTRÖM PDB (0.86 Å!!): Human Heart H-FABP, UKONS ICI Myocarditis & Planetary SSaSS/Radon/Coeliac 0.86 Å #119!! PDB DAO–Tyr128 = 2.635 Å SSaSS RR = 0.86 Rules G138–G140"}, {"n": 120, "key": "7aot", "pdb": "7AOT", "btn": "120 · FKBP51 0.85 Å TWELVE-DOZEN #120!! (7AOT)", "tag": "PDB: 7AOT · 0.85 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 33843131) · Human FKBP51 (#120!! · NICE NG243 Adrenal Crisis)", "title": "120 · FKBP51 0.85 Å TWELVE-DOZEN #120!! (7AOT)", "cats": ["all", "subangstrom", "pgx", "organ"], "kw": "120TH TWELVE-DOZEN SUB-ÅNGSTRÖM PDB (0.85 Å!!): Human FKBP51, NICE NG243 100 mg IV Hydrocortisone & Receipt #57 0.85 Å #120!! PDB RTQ–Tyr113 = 2.670 Å NG243 100 mg IV HC Receipt #57!"}, {"n": 121, "key": "5a1i", "pdb": "5A1I", "btn": "121 · Human MAT2A + Mg²⁺ + SAM 1.09 Å! (5A1I)", "tag": "PDB: 5A1I · 1.09 Å X-Ray! (PMID 26858410) · Human MAT2A + Mg²⁺ + K⁺ + SAM (#121! · PERIPrem & Methylation)", "title": "121 · Human MAT2A + Mg²⁺ + SAM 1.09 Å! (5A1I)", "cats": ["all", "pgx", "organ"], "kw": "121st PDB (1.09 Å!): Human MAT2A + Mg²⁺ + K⁺ + SAM, PXP Scars & Perinatal Methylation Shield 1.09 Å! #121! PDB Mg–Asp31 = 2.079 Å SAM–Asp179 = 2.636 Å Rule G141"}, {"n": 122, "key": "2c9v", "pdb": "2C9V", "btn": "122 · Dimeric Cu–Zn SOD1 9.64G-QiB #122! (2C9V)", "tag": "PDB: 2C9V · 1.07 Å X-Ray! (PMID 16406071) · Dimeric Human Cu–Zn SOD1 (#122! · 9.64G-QiB Gate G4)", "title": "122 · Dimeric Cu–Zn SOD1 9.64G-QiB #122! (2C9V)", "cats": ["all", "gateg4", "organ"], "kw": "122ND PDB (1.07 Å!): Dimeric Human Cu–Zn SOD1 — 9.64G-QiB on 9,990 Single-Shot BB-qLDPC + MSC Qubits 1.07 Å! #122! PDB 9.64G QiB · 9,990q 279.03× Spacetime! Cu–His48 = 1.961 Å"}, {"n": 123, "key": "4jok", "pdb": "4JOK", "btn": "123 · CFTR-CAL PDZ + iCAL36 1.09 Å! (4JOK)", "tag": "PDB: 4JOK · 1.09 Å X-Ray! (PMID 24210758) · Human CFTR-CAL PDZ + iCAL36 (#123! · CFTR Kaftrio & Pancreatitis)", "title": "123 · CFTR-CAL PDZ + iCAL36 1.09 Å! (4JOK)", "cats": ["all", "pgx", "organ"], "kw": "123rd PDB (1.09 Å!): Human CFTR-CAL PDZ + iCAL36 Rescue Peptide, Coherent QTUR & Kaftrio/WATERFALL Shield 1.09 Å! #123! PDB Ser8–His349 = 2.737 Å Kaftrio RR = 0.37 Rule G143"}, {"n": 124, "key": "6s2s", "pdb": "6S2S", "btn": "124 · Myelin P2 0.86 Å #124!! (6S2S)", "tag": "PDB: 6S2S · 0.86 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 31443388) · Human Myelin P2 + Palmitate (#124!! · ICH/aSAH & B6)", "title": "124 · Myelin P2 0.86 Å #124!! (6S2S)", "cats": ["all", "subangstrom", "organ"], "kw": "124TH SUB-ÅNGSTRÖM PDB (0.86 Å!!): Human Peripheral Myelin P2, <1h INTERACT3 ICH, aSAH & B6 Sheath Shield 0.86 Å #124!! PDB PLM–Tyr128 = 2.597 Å INTERACT3 OR = 0.86 Rules G142, G144"}, {"n": 125, "key": "2wfi", "pdb": "2WFI", "btn": "125 · PPIG + [Mg(H₂O)₆]²⁺ 0.75 Å CUBE-OF-FIVE #125!! (2WFI)", "tag": "PDB: 2WFI · 0.75 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 19499554) · Human PPIG + [Mg(H₂O)₆]²⁺ (#125!! · Cube-of-Five!)", "title": "125 · PPIG + [Mg(H₂O)₆]²⁺ 0.75 Å CUBE-OF-FIVE #125!! (2WFI)", "cats": ["all", "subangstrom", "organ"], "kw": "125TH CUBE-OF-FIVE SUB-ÅNGSTRÖM PDB (0.75 Å!!): Human PPIG + [Mg(H₂O)₆]²⁺, NHS PERIPrem & Receipt #58 0.75 Å #125!! PDB Mg–H₂O = 2.044 Å 0.972 Å Sub-Å Mean! Receipt #58!"}, {"n": 126, "key": "6o0k", "pdb": "6O0K", "btn": "126 · BCL-2 + Venetoclax 1.62 Å (6O0K)", "tag": "PDB: 6O0K · 1.62 Å X-Ray (PMID 31160589) · Human BCL-2 + Venetoclax (#126 · Non-Abelian D4 & TLS)", "title": "126 · BCL-2 + Venetoclax 1.62 Å (6O0K)", "cats": ["all", "pgx", "organ"], "kw": "126th PDB 1.62 Å Human BCL-2 + Venetoclax Non-Abelian D(D4) CAR-T CRS ICANS CLL14 HR=0.35 VIALE-A 5-wk TLS CYP3A4 <1h CG151 G145"}, {"n": 127, "key": "5mfa", "pdb": "5MFA", "btn": "127 · proMPO 36.48T-QiB #127! (5MFA)", "tag": "PDB: 5MFA · 1.20 Å X-Ray! (PMID 28348079) · Human proMPO + Sulfonium Heme (#127! · 36.48 Tera-QiB Gate G4!)", "title": "127 · proMPO 36.48T-QiB #127! (5MFA)", "cats": ["all", "gateg4", "organ"], "kw": "127th PDB 1.20 Å! 36.48 Tera-Quettibyte Human Neutrophil proMPO Sulfonium Heme 192L THC 9,891q Transversal FTQC 3,324.51× ICU ARDSNet PBW PROSEVA G146"}, {"n": 128, "key": "5tda", "pdb": "5TDA", "btn": "128 · UBR2 [Zn²⁺]₃ 0.79 Å #128!! (5TDA)", "tag": "PDB: 5TDA · 0.79 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 28392261) · Human UBR2 [Zn²⁺]₃ (#128!! · 13th Sub-Å!)", "title": "128 · UBR2 [Zn²⁺]₃ 0.79 Å #128!! (5TDA)", "cats": ["all", "subangstrom", "gateg4", "organ"], "kw": "128th Sub-Ångström PDB 0.79 Å!! 13th Sub-Å Human UBR2 [Zn²⁺]₃ ICU Myopathy Burn Denervation Suxamethonium Hyperkalaemia Rocuronium Sugammadex G146"}, {"n": 129, "key": "2g7b", "pdb": "2G7B", "btn": "129 · CRABP2 + Retinoic 1.18 Å! (2G7B)", "tag": "PDB: 2G7B · 1.18 Å X-Ray! (PMID 17447762) · Human CRABP2 + Retinoic Acid (#129! · SCARs & Isotretinoin PPP)", "title": "129 · CRABP2 + Retinoic 1.18 Å! (2G7B)", "cats": ["all", "pgx", "organ"], "kw": "129th PDB 1.18 Å! Human Epidermal CRABP2 Retinoic Acid Autonomous Liouvillian Cooling HLA-B*58:01 HLA-B*15:02 SJS/TEN Lamotrigine Valproate Isotretinoin PPP IIH G147"}, {"n": 130, "key": "1r6j", "pdb": "1R6J", "btn": "130 · MDA-9 PDZ2 0.73 Å SOVEREIGN #130!! (1R6J)", "tag": "PDB: 1R6J · 0.73 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 15081807) · Human Syntenin-1 / MDA-9 PDZ2 (#130!! · 14th Sub-Å!)", "title": "130 · MDA-9 PDZ2 0.73 Å SOVEREIGN #130!! (1R6J)", "cats": ["all", "subangstrom", "organ"], "kw": "130TH SOVEREIGN SUB-ÅNGSTRÖM PDB 0.73 Å!! 14th Sub-Å Human Syntenin-1 MDA-9 PDZ2 NHS 2WW Melanoma KEYNOTE-716 SOLO-1 Dupilumab MHRA JAKi Receipt #59 G148"}, {"n": 131, "key": "3e6i", "pdb": "3E6I", "btn": "131 · CYP2E1 8.89P-QiB 4D! (3E6I)", "tag": "PDB: 3E6I · 2.20 Å X-Ray + 310.15 K 16-Frame 4D! · Human Hepatic CYP2E1 + Heme + Indazole (#131! · 8.8881 Peta-QiB Gate G4!)", "title": "131 · CYP2E1 8.89P-QiB 4D! (3E6I)", "cats": ["all", "gateg4", "pgx"], "kw": "8.8881 Peta-QiB (8,888,134,721,418,052.00 QiB · 80e,78o · 204L THC · 10,362q · 3,386.02x Cut) Gate G4! 2.20 Å Human CYP2E1 + 310.15 K P=16 PIMD KIE = 7.1739 & Jin-Liu-Yu 4D Zone-3 GSH = 13.93% vs 0D 44.95% UK SNAP 12h NAC Fe–Cys437 = 2.281 Å Rule G150"}, {"n": 132, "key": "4qhe", "pdb": "4QHE", "btn": "132 · Human APE1 Mg²⁺ 1.40 Å 4D (4QHE)", "tag": "PDB: 4QHE · 1.40 Å X-Ray + 310.15 K 16-Frame 4D! · Human Base-Excision DNA Repair Endonuclease APE1 + Mg²⁺ (#132)", "title": "132 · Human APE1 Mg²⁺ 1.40 Å 4D (4QHE)", "cats": ["all", "pgx", "organ"], "kw": "1.40 Å Human APE1 + Mg²⁺ + 310.15 K 4D Breathing Ensemble: Boudaiffa 8.2 eV Crank-Nicolson LEE DNA Wavepacket, 4D-CT + DIBH Proton Bragg-Peak D95 = 98.01%, Darby Cardiac Sparing -87.5% & UKCA DPYD Gate MG401–Asp70 = 1.944 Å Rule G149"}, {"n": 133, "key": "3gd8", "pdb": "3GD8", "btn": "133 · Human AQP4 Water Pore 4D (3GD8)", "tag": "PDB: 3GD8 · 1.80 Å X-Ray + 310.15 K 16-Frame 4D! · Human Cerebral Astrocyte Aquaporin-4 (AQP4) NPA Water Wire (#133)", "title": "133 · Human AQP4 Water Pore 4D (3GD8)", "cats": ["all", "organ"], "kw": "1.80 Å Human Cerebral Aquaporin-4 (AQP4) + 310.15 K 4D Pore Gating: Schrodingerised 4D Cortical Stroke Penumbra Wave, 42-ICB Causal Light-Cone (+9.50 mL / +18.34M Neurons), 25 mg Tenecteplase Cap & <48h DESTINY Hemicraniectomy Asn213–HOH280 = 3.020 Å Rules G151 G152"}, {"n": 134, "key": "6tgu", "pdb": "6TGU", "btn": "134 · CK2α' 0.833 Å Sub-Å #134!! (6TGU)", "tag": "PDB: 6TGU · 0.833 Å SUB-ÅNGSTRÖM X-Ray!! · Human Protein Kinase CK2α' + N92 (#134!! · 15th Sub-Ångström Human PDB!)", "title": "134 · CK2α' 0.833 Å Sub-Å #134!! (6TGU)", "cats": ["all", "subangstrom", "organ"], "kw": "15th Sub-Ångström (0.833 Å!!) Human Crystal (#134!!): Human Protein Kinase CK2alpha' + N92 Neuro-Oncology & DNA Damage Checkpoint Benchmark N92:O03–Lys69:NZ = 2.660 Å PMID 32589844"}, {"n": 135, "key": "3ui4", "pdb": "3UI4", "btn": "135 · Parvulin 14 0.80 Å #135!! (3UI4)", "tag": "PDB: 3UI4 · 0.80 Å SUB-ÅNGSTRÖM X-Ray!! · Human Peptidyl-Prolyl Isomerase Parvulin 14 (PIN4) Proton Relay (Historic 135th PDB & 16th = 2⁴ Sub-Å!!)", "title": "135 · Parvulin 14 0.80 Å #135!! (3UI4)", "cats": ["all", "subangstrom", "organ"], "kw": "Historic 135th Sovereign PDB & 16th (2^4) Sub-Ångström (0.80 Å!!) Human Crystal: Human Parvulin 14 (PIN4) Dual-Histidine Catalytic Proton-Relay Wire His42–Asp74 = 2.795 Å His42–His123 = 2.878 Å PMID 22081960"}, {"n": 136, "key": "4enz", "pdb": "4ENZ", "btn": "136 · [Cu]₆ Ceruloplasmin 2.17E-QiB + 310K 4D #136! (4ENZ)", "tag": "PDB: 4ENZ · 2.60 Å X-Ray + 310.15 K 4D (PMID 23843990) · Human Hexacopper [Cu]₆ Ceruloplasmin (#136! · 2.1703 Exa-QiB rQPE!)", "title": "136 · [Cu]₆ Ceruloplasmin 2.17E-QiB + 310K 4D #136! (4ENZ)", "cats": ["all", "gateg4", "organ"], "kw": "First Exa-Quettibyte (2.1703 Exa-QiB = 2,170,336,313,250,078,464.00 QiB!) Gate G4 Target: Human Hexacopper [Cu]6 Ceruloplasmin Ferroxidase Wan Berta Campbell 1-Ancilla rQPE 10,920q Compact 3,781x / 3,561x Dual Cu1105-His103 = 1.733 Å Fast-Track GCA Sight Rescue OR=0.16 GiACTA Rule G154"}, {"n": 137, "key": "5p9j", "pdb": "5P9J", "btn": "137 · Human BTK + Ibrutinib 1.08 Å + 310K 4D #137! (5P9J)", "tag": "PDB: 5P9J · 1.08 Å Atomic X-Ray + 310.15 K 4D (PMID 28062735) · Human Bruton's Tyrosine Kinase + Covalent Ibrutinib (#137!)", "title": "137 · Human BTK + Ibrutinib 1.08 Å + 310K 4D #137! (5P9J)", "cats": ["all", "organ", "pgx"], "kw": "137th Sovereign PDB (1.08 Å + 310.15 K 4D): Human BTK Covalently Bound to Ibrutinib Cys481:SG = 1.850 Å Dicke N=16 Cytoskeletal Tryptophan UV Superradiance 15.5853x -92.11% ROS 4D Myelin Cable Uhthoff NICE NG220 MS Ofatumumab Ocrelizumab Natalizumab PML CYP2C9*3 Myasthenia Crisis Rule G153"}, {"n": 138, "key": "5o9h", "pdb": "5O9H", "btn": "138 · Human C5aR1 Allosteric GPCR 2.70 Å (5O9H)", "tag": "PDB: 5O9H · 2.70 Å Nature X-Ray (PMID 29300009) · Human Complement C5a Receptor 1 Extra-Helical Allosteric Pocket (#138)", "title": "138 · Human C5aR1 Allosteric GPCR 2.70 Å (5O9H)", "cats": ["all", "organ"], "kw": "138th PDB (Nature 2018): Human Complement C5aR1 Extra-Helical Allosteric Antagonist 9P2-Trp213:NE1 = 2.980 Å ADVOCATE Avacopan 65.7% ANCA Vasculitis TA825 RCOphth <= 5.0 mg/kg Actual Weight Hydroxychloroquine Scleroderma Renal Crisis Rule G154"}, {"n": 139, "key": "4tkj", "pdb": "4TKJ", "btn": "139 · Cardiac H-FABP 0.87 Å + 310K 4D #139!! (4TKJ)", "tag": "PDB: 4TKJ · 0.87 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 25491543) · Human Cardiac H-FABP + Palmitate (#139!! · 17th Sub-Å!)", "title": "139 · Cardiac H-FABP 0.87 Å + 310K 4D #139!! (4TKJ)", "cats": ["all", "subangstrom", "organ"], "kw": "139th Sovereign Sub-Ångström PDB (0.87 Å!! · 17th Sub-Å Human Crystal + 310.15 K 4D): Human Cardiac Fatty-Acid-Binding Protein FABP3 + Palmitate Tyr128 = 2.639 Å Huang Science 2022 2-Copy Bell Quantum Memory 5,825.42x AAGBI 20% Intralipid LAST Rescue IV Dantrolene Malignant Hyperthermia Rule G155"}, {"n": 140, "key": "7apw", "pdb": "7APW", "btn": "140 · Human FKBP51 0.89 Å #140!! NG31 (7APW)", "tag": "PDB: 7APW · 0.89 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 34820091) · Human FKBP51 Neuropathic Stress Chaperone (#140!! · 18th Sub-Å!!)", "title": "140 · Human FKBP51 0.89 Å #140!! NG31 (7APW)", "cats": ["all", "subangstrom", "organ"], "kw": "Historic 140th Sovereign PDB & 18th Sub-Ångström (0.89 Å!!) Human Crystal: Human FKBP51 (FKBP5) Ile87 H-Bond = 2.133 Å 24/7 Community NICE NG31 Home Palliative Syringe Driver Alfentanil eGFR<30 Water for Injections Cyclizine Levomepromazine 625/625 Parity Receipt #61 Rule G156"}, {"n": 141, "key": "6fnf", "pdb": "6FNF", "btn": "141 · Human EPHA2 + NVP-BHG712 1.556 Å + 310K 4D #141! (6FNF)", "tag": "PDB: 6FNF · 1.556 Å X-Ray + 310.15 K 4D (PMID 29928781) · Human EPHA2 + CellGemma Rank-1 NVP-BHG712 (#141!)", "title": "141 · Human EPHA2 + NVP-BHG712 1.556 Å + 310K 4D #141! (6FNF)", "cats": ["all", "pgx", "organ"], "kw": "141st Sovereign PDB (1.556 Å + 310.15 K 4D): Google DeepMind CellGemma Rank-1 Sensitizer NVP-BHG712 Bound to Human EPHA2 Kinase Thr692 = 2.718 Å S_comb=4.00 GPNMB Antigen Priming 48h Washout Selectivity 2.862x NICE NG230 Refractory Thyroid Selpercatinib Lenvatinib ROAR Rules G157 G158"}, {"n": 142, "key": "6be6", "pdb": "6BE6", "btn": "142 · [Zn²⁺, Ca²⁺] ADAM10 Sheddase 7.04Zi-QiB + 310K 4D #142! (6BE6)", "tag": "PDB: 6BE6 · 2.80 Å X-Ray + 310.15 K 4D (PMID 29224781) · Human [Zn²⁺, Ca²⁺] ADAM10 Sheddase (#142! · 7.0422 Zebi-QiB!)", "title": "142 · [Zn²⁺, Ca²⁺] ADAM10 Sheddase 7.04Zi-QiB + 310K 4D #142! (6BE6)", "cats": ["all", "gateg4", "organ"], "kw": "First Zebi-Quettibyte (7.042230 Zebi-QiB = 8,314,043,418,125,753,483,264.00 QiB!) Gate G4 Target: Human [Zn2+, Ca2+] ADAM10 Ectodomain Sheddase Campbell PRL 2019 qDRIFT 10,288 Gates + 1-Ancilla rQPE 12,033q Compact 4,012x / 3,799x Dual Zn701-His387 = 2.058 Å TA862 T-DXd ILD Sacituzumab UGT1A1*28/*28 BCMA TCE Rule G159"}, {"n": 143, "key": "6szm", "pdb": "6SZM", "btn": "143 · Human ACVR1 / ALK2 Kinase 1.42 Å (6SZM)", "tag": "PDB: 6SZM · 1.42 Å JMC X-Ray (PMID 32787083) · Human BMP Type-I Receptor Kinase ACVR1 / ALK2 (#143)", "title": "143 · Human ACVR1 / ALK2 Kinase 1.42 Å (6SZM)", "cats": ["all", "organ"], "kw": "143rd Sovereign PDB (1.42 Å): Human ACVR1 / ALK2 BMP Receptor Kinase M2Z503-His286 = 3.036 Å CellGemma Off-Target Kinase Selectivity Screen Paediatric & Adult TA630 Larotrectinib NTRK Fusion Oncology Rule G158"}, {"n": 144, "key": "5gji", "pdb": "5GJI", "btn": "144 · PI3K p85 SH2 + CD28 0.90 Å + 310K 4D #144!! (5GJI)", "tag": "PDB: 5GJI · 0.90 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 27927989) · Human PI3K p85 SH2 + CD28 pTyr191 (#144!! · 19th Sub-Å!)", "title": "144 · PI3K p85 SH2 + CD28 0.90 Å + 310K 4D #144!! (5GJI)", "cats": ["all", "subangstrom", "organ"], "kw": "144th Sovereign Sub-Ångström PDB (0.90 Å!! · 19th Sub-Å Human Crystal + 310.15 K 4D): Human PI3K p85 N-SH2 + CD28 pTyr191 Co-Stimulatory Synapse Ser361 = 2.637 Å 48h Pre-CAR-T TKI Washout Preserving 95.8% LCK/CD28 Activation Rule G157"}, {"n": 145, "key": "6fmc", "pdb": "6FMC", "btn": "145 · Human Neuropilin-1 (NRP1) 0.90 Å #145!! ctDNA IO (6FMC)", "tag": "PDB: 6FMC · 0.90 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 29648813) · Human Neuropilin-1 Immunoregulatory Co-Receptor (#145!! · 20th Sub-Å!!)", "title": "145 · Human Neuropilin-1 (NRP1) 0.90 Å #145!! ctDNA IO (6FMC)", "cats": ["all", "subangstrom", "organ"], "kw": "Historic 145th Sovereign PDB & 20th Sub-Ångström (0.90 Å!!) Human Crystal: Human Neuropilin-1 NRP1 Ser346 = 2.627 Å 4-Qubit Singlet DFS F=1.0000 CellGemma Safetensors Calibration Lock NHS GMS ctDNA-First NSCLC CheckMate 816 Osimertinib Post-PD-1 ILD Veto 650/650 Parity Receipt #62 Rule G160"}, {"n": 146, "key": "5vz4", "pdb": "5VZ4", "btn": "146 · Human GDF15–GFRAL Maternal Complex 2.20 Å + 310K 4D #146! (5VZ4)", "tag": "PDB: 5VZ4 · 2.20 Å Nature X-Ray + 310.15 K 4D (PMID 28953886) · Human GDF15–GFRAL Maternal Complex (#146!)", "title": "146 · Human GDF15–GFRAL Maternal Complex 2.20 Å + 310K 4D #146! (5VZ4)", "cats": ["all", "organ"], "kw": "146th Sovereign PDB (2.20 Å + 310.15 K 4D): Human GDF15–GFRAL Brainstem Complex Val87-Asn145 = 2.825 Å Fejzo Nature 2024 Hyperemesis Gravidarum Pabrinex Thiamine First Jordan-Babbush DQI arXiv:2408.08292 BF-DCQO MBRRACE-UK WOMAN TXA MAGPIE MgSO4 CHAMPION Carbetocin Rule G161"}, {"n": 147, "key": "5ze3", "pdb": "5ZE3", "btn": "147 · [Zn²⁺/Cu²⁺, Ca²⁺] LOXL2 1.69Yi-QiB + 310K 4D #147! (5ZE3)", "tag": "PDB: 5ZE3 · 2.40 Å PNAS X-Ray + 310.15 K 4D (PMID 29581294) · Human [Zn²⁺/Cu²⁺, Ca²⁺] LOXL2 (#147! · 1.6877 Yobi-QiB!)", "title": "147 · [Zn²⁺/Cu²⁺, Ca²⁺] LOXL2 1.69Yi-QiB + 310K 4D #147! (5ZE3)", "cats": ["all", "gateg4", "organ"], "kw": "First Yobi-Quettibyte (1.687687 Yobi-QiB = 2,040,288,832,535,149,899,243,520.00 QiB = 2.5864 Yotta-QB SI!) Gate G4 Target: Human [Zn2+/Cu2+, Ca2+] LOXL2 Lysyl Tyrosylquinone Precursor Zn803-Tyr689 = 1.852 Å Motlagh-Wiebe GQSP arXiv:2308.01501 Zhou-Lukin Transversal AFT arXiv:2406.17653 12,609q Compact 9,675x Cut NICE TA864 IPF Rules G162 G163"}, {"n": 148, "key": "3c7q", "pdb": "3C7Q", "btn": "148 · Human VEGFR2 + Nintedanib 2.10 Å #148! TA864 IPF (3C7Q)", "tag": "PDB: 3C7Q · 2.10 Å Cancer Res X-Ray (PMID 18559524) · Human VEGFR2 + Antifibrotic Nintedanib (#148!)", "title": "148 · Human VEGFR2 + Nintedanib 2.10 Å #148! TA864 IPF (3C7Q)", "cats": ["all", "pgx", "organ"], "kw": "148th Sovereign PDB (2.10 Å): Human VEGFR2 Kinase + Nintedanib BIBF 1120 Cys919 = 2.876 Å NICE TA864 INPULSIS INBUILD IPF PPF 49.24% FVC Preservation Pirfenidone CYP1A2 Fluvoxamine Veto PANTHER-IPF Triple Therapy HR=3.85 Harm Veto Rule G162"}, {"n": 149, "key": "3zsk", "pdb": "3ZSK", "btn": "149 · Human Galectin-3 Lectin 0.90 Å #149!! PAH & Fibrosis (3ZSK)", "tag": "PDB: 3ZSK · 0.90 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 22111949) · Human Galectin-3 Fibrosis Lectin (#149!! · 21st Sub-Å!)", "title": "149 · Human Galectin-3 Lectin 0.90 Å #149!! PAH & Fibrosis (3ZSK)", "cats": ["all", "subangstrom", "organ"], "kw": "149th Sovereign Sub-Ångström PDB (0.90 Å!! · 21st Sub-Å Human Crystal): Human Galectin-3 CRD GOL501-His158 = 2.712 Å STELLAR Sotatercept PAH HR=0.16 SERAPHIN Macitentan Bosentan ERA Pregnancy Teratogenicity & LFT Gate Rule G163"}, {"n": 150, "key": "2fma", "pdb": "2FMA", "btn": "150 · Sesquicentennial Human APP 0.85 Å + 310K 4D #150!! (2FMA)", "tag": "PDB: 2FMA · 0.85 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 17909280) · Sesquicentennial 150th PDB Human APP (#150!! · 22nd Sub-Å!!)", "title": "150 · Sesquicentennial Human APP 0.85 Å + 310K 4D #150!! (2FMA)", "cats": ["all", "subangstrom", "organ"], "kw": "SESQUICENTENNIAL 150TH SOVEREIGN PDB & 22ND SUB-ÅNGSTRÖM (0.85 Å!! + 310.15 K 4D) HUMAN CRYSTAL: Human Amyloid Precursor Protein E1 CuBD Cys144-Cys174 = 2.025 Å Chan-Koczor Shadow Spectroscopy Ding-Chen-Lin Lindbladian Lau-Clerk EP2 Petermann NICE NG98 SSNHL ACHIEVE Dementia Epley BPPV 675/675 Parity Receipt #63 Rule G164"}, {"n": 151, "key": "3eqm", "pdb": "3EQM", "btn": "151 · Human CYP19A1 Aromatase 1.65Ri-QiB + 310K 4D #151! (3EQM)", "tag": "PDB: 3EQM · 2.90 Å Nature X-Ray + 310.15 K 4D (PMID 19129847) · Human CYP19A1 Aromatase (#151! · 1.6545 Ronnibi-QiB!)", "title": "151 · Human CYP19A1 Aromatase 1.65Ri-QiB + 310K 4D #151! (3EQM)", "cats": ["all", "gateg4", "pgx", "organ"], "kw": "First Ronnibi-Quettibyte (1.654544 Robi-QiB = 2,048,231,173,218,995,709,225,238,528.00 QiB = 2.5964 Ronna-QB SI!) Gate G4 Target: Human CYP19A1 Aromatase Heme-Cys437 = 2.399 Å Androstenedione Asp309 = 2.721 Å GQSP + Zhou-Lukin Transversal AFT 13,185q Compact 9,730.75x Cut Premenopausal Letrozole Lock Rule G167"}, {"n": 152, "key": "1sqn", "pdb": "1SQN", "btn": "152 · Human Progesterone Receptor + Norethisterone 1.451 Å + 4D #152! (1SQN)", "tag": "PDB: 1SQN · 1.451 Å J Med Chem X-Ray + 310.15 K 4D (PMID 15189034) · Human PR + Norethisterone ABT (#152!)", "title": "152 · Human Progesterone Receptor + Norethisterone 1.451 Å + 4D #152! (1SQN)", "cats": ["all", "pgx", "organ"], "kw": "152nd Sovereign PDB (1.451 Å + 310.15 K 4D): Human Progesterone Receptor LBD + Norethisterone NDR1001-Arg766 = 2.761 Å NICE TA996 EDELWEISS 3 Linzagolix Yselty 200mg+ABT vs 75mg ABT-Free VTE Migraine with Aura Concomitant CHC Veto Rule G166"}, {"n": 153, "key": "5svk", "pdb": "5SVK", "btn": "153 · Human P2X3 Purinergic Nociceptor + ATP 2.773 Å #153! (5SVK)", "tag": "PDB: 5SVK · 2.773 Å Nature X-Ray (PMID 27626375) · Human P2X3 Pelvic Sensory Nociceptor + ATP (#153!)", "title": "153 · Human P2X3 Purinergic Nociceptor + ATP 2.773 Å #153! (5SVK)", "cats": ["all", "organ"], "kw": "153rd Sovereign PDB (2.773 Å): Human P2X3 Sensory Ion Channel + ATP Arg281 = 2.323 Å Neuro-Angiogenic Endometriosis Pain Wind-Up Gefapixant Eliapixant Non-Opioid Pelvic Physiotherapy MDT >14d Chronic Opioid Veto Rule G168"}, {"n": 154, "key": "4lbs", "pdb": "4LBS", "btn": "154 · Human AKR1B1 PGF2alpha Synthase 0.76 Å + 310K 4D #154!! (4LBS)", "tag": "PDB: 4LBS · 0.76 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 23988122) · Human AKR1B1 Endometrial PGF2alpha Synthase (#154!! · 23rd Sub-Å!)", "title": "154 · Human AKR1B1 PGF2alpha Synthase 0.76 Å + 310K 4D #154!! (4LBS)", "cats": ["all", "subangstrom", "organ"], "kw": "154th Sovereign Sub-Ångström PDB (0.76 Å!! + 310.15 K 4D · 23rd Sub-Å Human Crystal): Human AKR1B1 Endometrial PGF2alpha Synthase His110 = 2.676 Å Tyr48 = 2.762 Å 20 GB Multi-Modal Endometriosis Atlas GSE203191 CellGemma Sandia QUOPS NICE NG73 Normal Ultrasound Veto Rule G165"}, {"n": 155, "key": "5hbs", "pdb": "5HBS", "btn": "155 · Human RBP1 + Retinol 0.89 Å #155!! 24th Sub-Å Summit (5HBS)", "tag": "PDB: 5HBS · 0.89 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 26900151) · 155th PDB Human RBP1 Retinoid Gate (#155!! · 24th = 2 Dozen Sub-Å!!)", "title": "155 · Human RBP1 + Retinol 0.89 Å #155!! 24th Sub-Å Summit (5HBS)", "cats": ["all", "subangstrom", "organ"], "kw": "155TH SOVEREIGN PDB & 24TH = 2 DOZEN SUB-ÅNGSTRÖM (0.89 Å!!) HUMAN CRYSTAL: Human Cellular Retinol-Binding Protein 1 RBP1 Retinol Gln108 = 2.773 Å UT-EndoMRI 4D Peri-Ureteric DIE Stricture -82.15% ESHRE AMH Fertility Preservation 700/700 Parity Receipt #64 Rule G168"}, {"n": 156, "key": "3nxu", "pdb": "3NXU", "btn": "156 · Human CYP3A4 + Ritonavir MBI 2.00 Å + 310K 4D #156! (3NXU)", "tag": "PDB: 3NXU · 2.00 Å PNAS X-Ray + 310.15 K 4D (PMID 20937904) · Human CYP3A4 + Ritonavir MBI (#156! · Live Nexus Comb!)", "title": "156 · Human CYP3A4 + Ritonavir MBI 2.00 Å + 310K 4D #156! (3NXU)", "cats": ["all", "gateg4", "pgx", "organ"], "kw": "156th Sovereign PDB (2.00 Å + 310.15 K 4D): Human CYP3A4 + Irreversibly Heme-Ligated Ritonavir HEM508:FE-Cys442 = 2.284 Å Ser119 = 2.834 Å Paxlovid Nirmatrelvir 96-120h De Novo Resynthesis Washout 57x Tacrolimus Surge Veto Live Quantinuum Nexus 8q MCMR Comb Delta_TV = 0.03043 Rules G169-G170"}, {"n": 157, "key": "1og5", "pdb": "1OG5", "btn": "157 · Human CYP2C9 + S-Warfarin 2.55 Å + 310K 4D #157! (1OG5)", "tag": "PDB: 1OG5 · 2.55 Å Nature X-Ray + 310.15 K 4D (PMID 12861225) · Human CYP2C9 + Bound S-Warfarin (#157! · CPIC *2/*3!)", "title": "157 · Human CYP2C9 + S-Warfarin 2.55 Å + 310K 4D #157! (1OG5)", "cats": ["all", "gateg4", "pgx", "organ"], "kw": "157th Sovereign PDB (2.55 Å + 310.15 K 4D): Human Cytochrome P450 2C9 CYP2C9 + S-Warfarin HEC501:FE-Cys435 = 2.304 Å Phe100 = 3.058 Å CPIC CYP2C9*2/*3 EU-PACT Warfarin & NSAID Celecoxib 50-75% Dose Reduction Bleed Shield Rule G171"}, {"n": 158, "key": "5f19", "pdb": "5F19", "btn": "158 · Aspirin-Acetylated Human COX-2 (PTGS2) 2.04 Å #158! (5F19)", "tag": "PDB: 5F19 · 2.04 Å Biochemistry X-Ray (PMID 26859324) · Aspirin-Acetylated Human COX-2 OAS530 (#158!)", "title": "158 · Aspirin-Acetylated Human COX-2 (PTGS2) 2.04 Å #158! (5F19)", "cats": ["all", "pgx", "organ"], "kw": "158th Sovereign PDB (2.04 Å): Aspirin-Acetylated Human Cyclooxygenase-2 COX-2 PTGS2 COH601:CO-His388 = 2.145 Å OAS530-Leu531 = 2.235 Å PRECISION Celecoxib GI Bleed PPI Gastroprotection Below-Threshold [[8,3,2]] Colour-Code QEC Rule G171"}, {"n": 159, "key": "2wfj", "pdb": "2WFJ", "btn": "159 · Human PPIG Cyclophilin G 0.75 Å + 310K 4D #159!! (2WFJ)", "tag": "PDB: 2WFJ · 0.75 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 19499554) · Human PPIG Immunophilin (#159!! · 25th Sub-Å!)", "title": "159 · Human PPIG Cyclophilin G 0.75 Å + 310K 4D #159!! (2WFJ)", "cats": ["all", "subangstrom", "pgx", "organ"], "kw": "159th Sovereign Sub-Ångström PDB (0.75 Å!! + 310.15 K 4D · 25th Sub-Å Human Crystal): Human Peptidyl-Prolyl Cis-Trans Isomerase G PPIG Arg67-Gln75 = 2.793 Å His104-Asp135 = 2.791 Å CPIC CYP3A5*1 Tacrolimus 1.75x Transplant TDM Calcineurin NSAID AKI Veto 0-Ancilla Shadow Rule G172"}, {"n": 160, "key": "7a5m", "pdb": "7A5M", "btn": "160 · Landmark Human ENAH EVH1 + ProM 0.78 Å #160!! 26th Sub-Å Summit (7A5M)", "tag": "PDB: 7A5M · 0.78 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 33184177) · Landmark 160th PDB Human ENAH EVH1 (#160!! · 26th Sub-Å!!)", "title": "160 · Landmark Human ENAH EVH1 + ProM 0.78 Å #160!! 26th Sub-Å Summit (7A5M)", "cats": ["all", "subangstrom", "organ"], "kw": "LANDMARK 160TH SOVEREIGN PDB & 26TH SUB-ÅNGSTRÖM (0.78 Å!!) HUMAN CRYSTAL: Human Ena/VASP-Like Protein ENAH EVH1 + ProM Inhibitor JQ0-Arg47 = 2.910 Å Tyr38 = 2.440 Å Quantinuum Nexus 0.0 HQC Cloud Execution 725/725 Parity Receipt #65 Rule G172"}, {"n": 161, "key": "4wnu", "pdb": "4WNU", "btn": "161 · Human CYP2D6 + Quinidine 2.26 Å + 310K 4D #161! (4WNU)", "tag": "PDB: 4WNU · 2.26 Å X-Ray + 310.15 K 4D (PMID 25555909) · Human CYP2D6 + Quinidine (#161!)", "title": "161 · Human CYP2D6 + Quinidine 2.26 Å + 310K 4D #161! (4WNU)", "cats": ["all", "gateg4", "pgx", "organ"], "kw": "161st Sovereign PDB (2.26 Å + 310.15 K 4D): Human Cytochrome P450 2D6 CYP2D6 + Quinidine HEM601:FE-Cys443 = 2.221 Å Glu216-QDN602 = 2.763 Å Live 156q IBM Heron r2 ibm_marrakesh SQD 0.0359 mHa CPIC CYP2D6 Opioids NICE NG97 Actias QCM Music Rule G173"}, {"n": 162, "key": "2h11", "pdb": "2H11", "btn": "162 · Human TPMT + SAH 1.89 Å + 310K 4D #162! (2H11)", "tag": "PDB: 2H11 · 1.89 Å X-Ray + 310.15 K 4D (PMID 17243178) · Human TPMT + SAH (#162!)", "title": "162 · Human TPMT + SAH 1.89 Å + 310K 4D #162! (2H11)", "cats": ["all", "pgx", "organ"], "kw": "162nd Sovereign PDB (1.89 Å + 310.15 K 4D): Human Thiopurine S-Methyltransferase TPMT + SAH Glu90-SAH300 = 2.504 Å CPIC TPMT NUDT15 Azathioprine Allopurinol 75% Dose Cut 119B W3C .wasm Quantinuum Nexus QCCD Rule G174"}, {"n": 163, "key": "3qx3", "pdb": "3QX3", "btn": "163 · Human TOP2B + Cleaved DNA + Etoposide 2.16 Å #163! (3QX3)", "tag": "PDB: 3QX3 · 2.16 Å Science X-Ray (PMID 21778401) · Human TOP2B + DNA + Etoposide (#163!)", "title": "163 · Human TOP2B + Cleaved DNA + Etoposide 2.16 Å #163! (3QX3)", "cats": ["all", "gateg4", "organ"], "kw": "163rd Sovereign PDB (2.16 Å): Human Topoisomerase IIbeta TOP2B + Cleaved DNA + Etoposide Asp559-MG1222 = 2.242 Å ESC 2022 Cardio-Oncology Anthracycline Trastuzumab Dexrazoxane 56q 1.000 EiB MPS Rule G175"}, {"n": 164, "key": "6q00", "pdb": "6Q00", "btn": "164 · Human TDP2 UBA + Ubiquitin 0.85 Å + 310K 4D #164!! (6Q00)", "tag": "PDB: 6Q00 · 0.85 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 32356875) · Human TDP2 + Ubiquitin (#164!! · 27th Sub-Å!)", "title": "164 · Human TDP2 UBA + Ubiquitin 0.85 Å + 310K 4D #164!! (6Q00)", "cats": ["all", "subangstrom", "organ"], "kw": "164th Sovereign Sub-Ångström PDB (0.85 Å!! + 310.15 K 4D · 27th Sub-Å Human Crystal): Human Tyrosyl-DNA Phosphodiesterase 2 TDP2 UBA + Ubiquitin Arg42-Ubq:Asn59 = 2.703 Å Coecke ZX 5.5385x Cut Mol* 3D Viewer ESC 2022 Cardio-Oncology Rule G175"}, {"n": 165, "key": "9hds", "pdb": "9HDS", "btn": "165 · Landmark Human UMPS + TMP 0.86 Å #165!! 28th Sub-Å Summit (9HDS)", "tag": "PDB: 9HDS · 0.86 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 41058608) · Landmark 165th PDB Human UMPS + TMP (#165!! · 28th Sub-Å!!)", "title": "165 · Landmark Human UMPS + TMP 0.86 Å #165!! 28th Sub-Å Summit (9HDS)", "cats": ["all", "subangstrom", "pgx", "organ"], "kw": "LANDMARK 165TH SOVEREIGN PDB & 28TH SUB-ÅNGSTRÖM (0.86 Å!!) HUMAN CRYSTAL: Human Uridine Monophosphate Synthase UMPS + TMP Arg451-TMP503 = 2.697 Å MHRA DPYD 28d Brivudine Veto <=96h Uridine Triacetate Rescue 96% Survival 750/750 Parity Receipt #66 Rule G176"}, {"n": 166, "key": "3l9q", "pdb": "3L9Q", "btn": "166 · Human PRIM2 [4Fe-4S] 1.70 Å + 310K 4D #166! (3L9Q)", "tag": "PDB: 3L9Q · 1.70 Å X-Ray + 310.15 K 4D (PMID 20643958) · Human DNA Primase PRIM2 [4Fe-4S] (#166!)", "title": "166 · Human PRIM2 [4Fe-4S] 1.70 Å + 310K 4D #166! (3L9Q)", "cats": ["all", "gateg4", "pgx"], "kw": "166th PDB + 22nd 310.15 K 4D Human DNA Primase PRIM2 [4Fe-4S] SF4500:FE4-Cys287:SG = 2.295 Å 100q 2D Heavy-Hex Spin-Bath Echo 16.000 QiB PAOLA-1 HR=0.33 PRIMA HR=0.43 PARP1 Cytopenia Rule G178"}, {"n": 167, "key": "8trw", "pdb": "8TRW", "btn": "167 · Crown #5,127 Human LIAS Dual-[4Fe-4S] 1.54 Å + 310K 4D #167! (8TRW)", "tag": "PDB: 8TRW · 1.54 Å X-Ray + 310.15 K 4D (PMID 40640146) · Dyson Prototype #5,127 Human LIAS Dual-[4Fe-4S] (#167!)", "title": "167 · Crown #5,127 Human LIAS Dual-[4Fe-4S] 1.54 Å + 310K 4D #167! (8TRW)", "cats": ["all", "gateg4", "pgx"], "kw": "Dyson Prototype #5,127 Winner! 167th PDB + 23rd 310.15 K 4D Human Lipoyl Synthase LIAS Dual-[4Fe-4S] SF4404:FE1-Ser352:OG = 2.080 Å 60q CAS(30e,30o) 170.97 PiB Dual-Heron ibm_kingston + ibm_fez +71.60 mHa over CISD |dE|=0.499 mHa R61 LIAS VUS ATP7B Cuproptosis Rule G177"}, {"n": 168, "key": "2hrc", "pdb": "2HRC", "btn": "168 · Human FECH R115L EPP [2Fe-2S] 1.70 Å #168! (2HRC)", "tag": "PDB: 2HRC · 1.70 Å X-Ray (PMID 17261801) · Human Ferrochelatase FECH R115L EPP [2Fe-2S] (#168!)", "title": "168 · Human FECH R115L EPP [2Fe-2S] 1.70 Å #168! (2HRC)", "cats": ["all", "gateg4", "organ"], "kw": "168th PDB Human Ferrochelatase FECH R115L [2Fe-2S] FES1501:FE1-Cys196:SG = 2.314 Å Erythropoietic Protoporphyria EPP ALAS2 Oral-Iron Paradox Veto NICE HST2 Afamelanotide 69.4h Rule G179"}, {"n": 169, "key": "4tjz", "pdb": "4TJZ", "btn": "169 · Human Cardiac FABP3 0.87 Å #169!! 29th Sub-Å (4TJZ)", "tag": "PDB: 4TJZ · 0.87 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 25491543) · Human Heart FABP3 + Alkanoate (#169!! · 29th Sub-Å!!)", "title": "169 · Human Cardiac FABP3 0.87 Å #169!! 29th Sub-Å (4TJZ)", "cats": ["all", "subangstrom", "organ"], "kw": "169th PDB & 29th Sub-Angstrom (<1.00 Å) Human Crystal 0.87 Å Cardiac H-FABP FABP3 DKA200:O2-Tyr128:OH = 2.623 Å High-STEACS NICE DG40 <3h Serial 0h/1h hs-cTnI Chest-Pain Triage Rule G180"}, {"n": 170, "key": "3bcj", "pdb": "3BCJ", "btn": "170 · Landmark Human AKR1B1 + Fidarestat 0.78 Å + 310K 4D #170!! 30th Sub-Å (3BCJ)", "tag": "PDB: 3BCJ · 0.78 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 18284183) · Landmark 170th PDB & 30th Sub-Å Human AKR1B1 + Fidarestat (#170!!)", "title": "170 · Landmark Human AKR1B1 + Fidarestat 0.78 Å + 310K 4D #170!! 30th Sub-Å (3BCJ)", "cats": ["all", "subangstrom", "organ"], "kw": "LANDMARK 170TH PDB, 30TH SUB-ANGSTROM (<1.00 Å) HUMAN CRYSTAL & 24TH 310.15 K 4D ENSEMBLE 0.78 Å Human Aldose Reductase AKR1B1 + NADP+ + Fidarestat NAP318:O2X-Thr265:OG1 = 2.653 Å Loaded in Mol* NICE CG173 Neuropathy Opioid Veto 775/775 Parity >+£105.62B/yr Receipt #67 Rule G180"}, {"n": 171, "key": "8wsm", "pdb": "8WSM", "btn": "171 · Human NLRP3 NACHT + Mg²⁺ + XE3 2.70 Å + 310K 4D #171! (8WSM)", "tag": "PDB: 8WSM · 2.70 Å X-Ray + 310.15 K 4D (PMID 38116417) · Human NLRP3 Inflammasome NACHT (#171!)", "title": "171 · Human NLRP3 NACHT + Mg²⁺ + XE3 2.70 Å + 310K 4D #171! (8WSM)", "cats": ["all", "gateg4", "organ"], "kw": "171st PDB & 25th 310.15 K 4D Ensemble Human NLRP3 Inflammasome NACHT + Mg2+ + ADP + Inhibitor XE3 MG701-Thr233 = 2.118 Å XE3-Arg351 = 2.673 Å STRING NLRP3-JAK1 = 0.630 Colchicine Clarithromycin CYP3A4 P-gp CKD Veto Rule G181"}, {"n": 172, "key": "6n7a", "pdb": "6N7A", "btn": "172 · Human JAK1 Kinase + KEV 1.33 Å + 310K 4D #172! (6N7A)", "tag": "PDB: 6N7A · 1.33 Å X-Ray + 310.15 K 4D (PMID 30981576) · Human Tyrosine Kinase JAK1 (#172!)", "title": "172 · Human JAK1 Kinase + KEV 1.33 Å + 310K 4D #172! (6N7A)", "cats": ["all", "pgx", "organ"], "kw": "172nd PDB & 26th 310.15 K 4D Ensemble 1.33 Å Human JAK1 Kinase + Selective Inhibitor KEV Leu959 = 2.888 Å CellGemma 4-Decoder Cytokine Perturbation MHRA DSU JAKi >=65y Smoking CV VTE Malignancy Veto Rule G182"}, {"n": 173, "key": "8dsc", "pdb": "8DSC", "btn": "173 · Human NAMPT + Activator TIE 1.32 Å #173! (8DSC)", "tag": "PDB: 8DSC · 1.32 Å X-Ray (PMID 36746631) · Human NAMPT NAD+ Salvage + NP-A1-R TIE (#173!)", "title": "173 · Human NAMPT + Activator TIE 1.32 Å #173! (8DSC)", "cats": ["all", "organ"], "kw": "173rd PDB 1.32 Å Human Nicotinamide Phosphoribosyltransferase NAMPT + NCA + PO4 + Activator TIE1003-Lys189 = 3.009 Å NAD+ Salvage T-Cell Bioenergetics NAMPTi Thrombocytopenia Retinal ERG Gate Rule G184"}, {"n": 174, "key": "8r5k", "pdb": "8R5K", "btn": "174 · Human FKBP51 + Antascomicine B 0.89 Å #174!! 31st Sub-Å (8R5K)", "tag": "PDB: 8R5K · 0.89 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 38582133) · Human FKBP5 + Y6Z (#174!! · 31st Sub-Å!!)", "title": "174 · Human FKBP51 + Antascomicine B 0.89 Å #174!! 31st Sub-Å (8R5K)", "cats": ["all", "subangstrom", "pgx"], "kw": "31ST SUB-ÅNGSTRÖM HUMAN CRYSTAL & 174TH PDB 0.89 Å Human FKBP5 FKBP51 + Antascomicine B Y6Z301-Tyr113 = 2.594 Å Y6Z201-Ile87 = 2.927 Å HPA Stress Glucocorticoid Steroid-Sparing Prednisolone Taper Rule G181"}, {"n": 175, "key": "4qb3", "pdb": "4QB3", "btn": "175 · Landmark Human BRD4 BD1 + Olinone 0.94 Å + 310K 4D #175!! 32nd Sub-Å (4QB3)", "tag": "PDB: 4QB3 · 0.94 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D (PMID 24954007) · Landmark 175th PDB & 32nd = 2^5 Sub-Å BRD4 BD1 (#175!!)", "title": "175 · Landmark Human BRD4 BD1 + Olinone 0.94 Å + 310K 4D #175!! 32nd Sub-Å (4QB3)", "cats": ["all", "subangstrom", "organ"], "kw": "LANDMARK 175TH PDB, 32ND = 2^5 SUB-ÅNGSTRÖM HUMAN CRYSTAL & 27TH = 3^3 310.15 K 4D ENSEMBLE 0.94 Å Human BRD4 BD1 + Olinone 30M201-Asn140 = 2.934 Å Loaded in Mol* Pre-CAR-T >=24-48h BETi Washout 800/800 Parity +£112.78B/yr Receipt #68 Rule G183"}, {"n": 176, "key": "7p0o", "pdb": "7P0O", "btn": "176 · Human CISD1 [2Fe-2S]2 1.65 Å + 310K 4D #176! (7P0O)", "tag": "PDB: 7P0O · 1.65 Å X-Ray + 310.15 K 4D · Human CISD1 [2Fe-2S]2 (#176!)", "title": "176 · Human CISD1 [2Fe-2S]2 1.65 Å + 310K 4D #176! (7P0O)", "cats": ["all", "gateg4", "pgx"], "kw": "1.65 Å Human Mitochondrial CISD1 mitoNEET [3Cys-1His] [2Fe-2S]2 Ferroptosis Gate Fe2-His87 = 2.081 Å Real PySCF 2.15.0 CASCI(6e,6o) 0.8615 mHa 28th 310.15 K 4D Ensemble DPYD 5-FU Rule G185"}, {"n": 177, "key": "6oim", "pdb": "6OIM", "btn": "177 · Human KRAS G12C + Sotorasib 1.65 Å + 310K 4D #177! (6OIM)", "tag": "PDB: 6OIM · 1.65 Å X-Ray + 310.15 K 4D · Human KRAS G12C + Sotorasib (#177!)", "title": "177 · Human KRAS G12C + Sotorasib 1.65 Å + 310K 4D #177! (6OIM)", "cats": ["all", "organ", "pgx"], "kw": "1.65 Å Human KRAS G12C Covalent Sotorasib CHEMBL5174767 Cys12-MOV = 1.805 Å CodeBreaK 200 HR=0.66 >=21-30d Post-PD-1 Hepatotoxicity Washout 29th 310.15 K 4D Rule G186"}, {"n": 178, "key": "6adg", "pdb": "6ADG", "btn": "178 · Human IDH1 R132H + Vorasidenib 3.00 Å #178! (6ADG)", "tag": "PDB: 6ADG · 3.00 Å X-Ray · Human IDH1 R132H + Vorasidenib (#178!)", "title": "178 · Human IDH1 R132H + Vorasidenib 3.00 Å #178! (6ADG)", "cats": ["all", "organ", "pgx"], "kw": "3.00 Å Human Mutant IDH1 R132H Allosteric Dimer + Vorasidenib CHEMBL4594378 Gln277 = 2.794 Å INDIGO NEJM 2023 Glioma PFS HR=0.39 Rule G186"}, {"n": 179, "key": "3ql9", "pdb": "3QL9", "btn": "179 · Human ATRX ADD Zn3 0.93 Å #179!! 33rd Sub-Å (3QL9)", "tag": "PDB: 3QL9 · 0.93 Å SUB-ÅNGSTRÖM X-Ray!! · Human ATRX ADD Trinuclear Zn3 (#179!! · 33rd Sub-Å)", "title": "179 · Human ATRX ADD Zn3 0.93 Å #179!! 33rd Sub-Å (3QL9)", "cats": ["all", "subangstrom", "gateg4", "organ"], "kw": "33rd Sub-Ångström Human Crystal 0.93 Å!! ATRX ADD Trinuclear Zn3 + H3K9me3 ZN1-Cys200 = 2.268 Å WHO CNS5 Astrocytoma vs Oligodendroglioma Triage Rule G186"}, {"n": 180, "key": "6te2", "pdb": "6TE2", "btn": "180 · Landmark Human CSNK2A2 + N4N 0.922 Å + 310K 4D #180!! 34th Sub-Å (6TE2)", "tag": "PDB: 6TE2 · 0.922 Å SUB-ÅNGSTRÖM X-Ray!! + 310.15 K 4D · Landmark 180th PDB & 34th Sub-Å CSNK2A2 (#180!!)", "title": "180 · Landmark Human CSNK2A2 + N4N 0.922 Å + 310K 4D #180!! 34th Sub-Å (6TE2)", "cats": ["all", "subangstrom", "organ"], "kw": "Landmark 180th PDB, 34th Sub-Ångström Crystal 0.922 Å!! & 30th 310.15 K 4D Ensemble Human CSNK2A2 + N4N Lys69 = 2.790 Å Loaded in Mol* MedGemma 2 Enhertu Grade 1 ILD Hold 825/825 Parity Receipt #69 Rule G187"}, {"n": 181, "key": "7xrr", "pdb": "7XRR", "btn": "181 · Human HCRTR2 + Lemborexant 2.89 Å + 310K 4D #181! (7XRR)", "tag": "PDB: 7XRR · 2.89 Å X-Ray + 31st 310.15 K 4D · Human Orexin-2 Receptor HCRTR2 + Lemborexant (#181!)", "title": "181 · Human HCRTR2 + Lemborexant 2.89 Å + 310K 4D #181! (7XRR)", "cats": ["all", "pgx", "organ"], "kw": "181st PDB + 31st 310.15 K 4D! 2.89 Å Human HCRTR2 Orexin-2 Receptor + Lemborexant NRK CBraMod Sleep-EEG 87Rb OPM-MEG NICE NG202 OSA TA877 Daridorexant CYP3A4 Veto Rule G190"}, {"n": 182, "key": "8d7n", "pdb": "8D7N", "btn": "182 · Human CSNK1D + PER2 1.66 Å + 310K 4D #182! (8D7N)", "tag": "PDB: 8D7N · 1.66 Å X-Ray + 32nd 310.15 K 4D · Human Casein Kinase 1d CSNK1D + PER2 Peptide (#182!)", "title": "182 · Human CSNK1D + PER2 1.66 Å + 310K 4D #182! (8D7N)", "cats": ["all", "organ"], "kw": "182nd PDB + 32nd 310.15 K 4D! 1.66 Å Human CSNK1D + PER2 Circadian Phosphodegron UK Biobank ssl-wearables Wrist Accelerometry Capture-24 NICE CG161 Nocturnal Falls Rule G191"}, {"n": 183, "key": "5abw", "pdb": "5ABW", "btn": "183 · Human ELANE + WQQ 1.60 Å + 310K 4D #183! (5ABW)", "tag": "PDB: 5ABW · 1.60 Å X-Ray + 33rd 310.15 K 4D · Human Neutrophil Elastase ELANE + WQQ (#183!)", "title": "183 · Human ELANE + WQQ 1.60 Å + 310K 4D #183! (5ABW)", "cats": ["all", "organ"], "kw": "183rd PDB + 33rd 310.15 K 4D! 1.60 Å Human Neutrophil Elastase ELANE + Pre-Adaptive Inhibitor WQQ SPRSound EAT-large Lung Auscultation NICE NG115 COPD Bronchiectasis Rule G191"}, {"n": 184, "key": "6fo5", "pdb": "6FO5", "btn": "184 · Human BRD4 BD1 + DZH 0.95 Å #184!! 35th Sub-Å (6FO5)", "tag": "PDB: 6FO5 · 0.95 Å SUB-ÅNGSTRÖM X-Ray!! · 35th Sub-Å Human BRD4 BD1 + Xanthine DZH (#184!!)", "title": "184 · Human BRD4 BD1 + DZH 0.95 Å #184!! 35th Sub-Å (6FO5)", "cats": ["all", "subangstrom", "organ"], "kw": "35th Sub-Angstrom (0.95 Å!!) Human PDB #184!! BRD4 BD1 + Fragment-Grown Xanthine DZH Asn140 ChemBERTa x CellGemma Epigenetic Oncology Platonic Reader Rule G189"}, {"n": 185, "key": "7g0z", "pdb": "7G0Z", "btn": "185 · Landmark Human FABP4 + WMB 0.84 Å #185!! 36th=6^2 Sub-Å (7G0Z)", "tag": "PDB: 7G0Z · 0.84 Å SUB-ÅNGSTRÖM X-Ray!! · Landmark 185th PDB & 36th=6^2 Sub-Å Human FABP4 + WMB (#185!!)", "title": "185 · Landmark Human FABP4 + WMB 0.84 Å #185!! 36th=6^2 Sub-Å (7G0Z)", "cats": ["all", "subangstrom", "gateg4", "organ"], "kw": "Landmark 185th PDB & 36th=6^2 Sub-Angstrom (0.84 Å!!) Human FABP4 + Allosteric Inhibitor WMB Arg106 Arg126 Tyr128 Mol* Annotated ESM-2 650M Zero-Paired-Training Platonic Reasoning Receipt #70 Rule G192"}, {"n": 186, "key": "1ao6", "pdb": "1AO6", "btn": "186 · Human Serum Albumin + 4D (1AO6)", "tag": "PDB: 1AO6 · 2.50 Å X-Ray + 34th 310.15 K 4D (PMID 10388840) · Human Serum Albumin Sudlow IIA (#186!)", "title": "186 · Human Serum Albumin + 4D (1AO6)", "cats": ["all", "organ"], "kw": "2.50 Å Human Serum Albumin ALB Sudlow IIA + 34th 310.15 K 4D Benchtop 60 MHz MPF 5-FU FBAL Cardiotoxicity TDM Rule G193"}, {"n": 187, "key": "1tta", "pdb": "1TTA", "btn": "187 · Human Transthyretin TTR + 4D (1TTA)", "tag": "PDB: 1TTA · 1.70 Å X-Ray + 35th 310.15 K 4D (PMID 8428915) · Human Transthyretin Dimer (#187!)", "title": "187 · Human Transthyretin TTR + 4D (1TTA)", "cats": ["all", "gateg4", "pgx"], "kw": "1.70 Å Human Transthyretin TTR Dimer + 35th 310.15 K 4D Time-Reversed OTOC2 Butterfly Spin Echo 40/44 OBP Stalled 2.0157-nat 36q MPS Wall 2.077x WT 7.82 Å vs Val30Met 9.14 Å NICE TA984 Tafamidis Rule G193"}, {"n": 188, "key": "2dn1", "pdb": "2DN1", "btn": "188 · Human Oxy-Hb Fe-O2 1.25 Å + 36th 4D (2DN1)", "tag": "PDB: 2DN1 · 1.25 Å X-Ray + 36th=6^2 310.15 K 4D (PMID 16765986) · Human Oxy-Haemoglobin Fe-O2 (#188!)", "title": "188 · Human Oxy-Hb Fe-O2 1.25 Å + 36th 4D (2DN1)", "cats": ["all", "gateg4", "organ"], "kw": "1.25 Å Human Oxy-Haemoglobin HBA1/HBB Fe-O2 1.817 Å + 36th=6^2 310.15 K 4D Real PySCF 2.15 sfx2c1e CAS(6e,6o) SKQD-DMFT 10.15x vs MaxEnt Dual-Heron |dE|=0.02 mHa MHRA Occult Hypoxaemia Co-Oximetry Rule G194"}, {"n": 189, "key": "7fbf", "pdb": "7FBF", "btn": "189 · Human Heart FABP3 0.86 Å #189!! (7FBF)", "tag": "PDB: 7FBF · 0.86 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 42190779) · 37th Sub-Å Human Heart FABP3 (#189!!)", "title": "189 · Human Heart FABP3 0.86 Å #189!! (7FBF)", "cats": ["all", "subangstrom", "organ"], "kw": "0.86 Å 37th Sub-Ångström Human Heart Fatty Acid-Binding Protein 3 FABP3 Soundness-Screened [15,5,7] Algebraic BCH/RS DQI 0.800 vs SA 0.632 NICE DG40 Serial Troponin Rule G195"}, {"n": 190, "key": "7r2h", "pdb": "7R2H", "btn": "190 · Landmark Human PPIF 0.79 Å #190!! (7R2H)", "tag": "PDB: 7R2H · 0.79 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 41881208) · Landmark 190th PDB & 38th Sub-Å Human PPIF (#190!!)", "title": "190 · Landmark Human PPIF 0.79 Å #190!! (7R2H)", "cats": ["all", "subangstrom", "organ"], "kw": "0.79 Å Landmark 190th PDB & 38th Sub-Ångström Human Mitochondrial Cyclophilin D PPIF Ischaemia-Reperfusion mPTP Multiplex DQI 875/875 Parity +£137.70B/yr Shadow & Receipt #71 a2cff69b Rule G196"}, {"n": 191, "key": "2dn2", "pdb": "2DN2", "btn": "191 · Human Deoxy-Haemoglobin S=2 1.25 Å + 37th 4D #191! (2DN2)", "tag": "PDB: 2DN2 · 1.25 Å X-Ray + 37th 310.15 K 4D (PMID 16765986) · Human T-State Deoxy-Haemoglobin S=2 (#191!)", "title": "191 · Human Deoxy-Haemoglobin S=2 1.25 Å + 37th 4D #191! (2DN2)", "cats": ["all", "gateg4", "organ"], "kw": "1.25 Å Human T-State Deoxy-Haemoglobin Quintet S=2 Fe Doming 0.3889 Å 56q CAS(28e,28o) SKQD Beats Selected-CI +100.38 mHa & PT-MCMC +1523.85 mHa 37th 4D Rule G198"}, {"n": 192, "key": "2dn3", "pdb": "2DN3", "btn": "192 · Human COHb Fe(II)-CO 1.25 Å + 38th 4D #192! (2DN3)", "tag": "PDB: 2DN3 · 1.25 Å X-Ray + 38th 310.15 K 4D (PMID 16765986) · Human Carbonmonoxy-Haemoglobin COHb (#192!)", "title": "192 · Human COHb Fe(II)-CO 1.25 Å + 38th 4D #192! (2DN3)", "cats": ["all", "gateg4", "organ"], "kw": "1.25 Å Human Carbonmonoxy-Haemoglobin COHb Fe-C 1.7358 Å 56q & 72q CAS(36e,36o) PySCF 2.15 X2C SKQD-DMFT 39.88× vs MaxEnt Cross-Heron 19.01 mHa 0-SWAP 56q SelenePlus 38th 4D Mol* Sidecar Rule G198"}, {"n": 193, "key": "3p5q", "pdb": "3P5Q", "btn": "193 · Human Ferric MetHb S=5/2 2.00 Å + 39th 4D #193! (3P5Q)", "tag": "PDB: 3P5Q · 2.00 Å X-Ray + 39th 310.15 K 4D (PMID 21636902) · Human Ferric Aquomet-Haemoglobin MetHb (#193!)", "title": "193 · Human Ferric MetHb S=5/2 2.00 Å + 39th 4D #193! (3P5Q)", "cats": ["all", "gateg4", "pgx", "organ"], "kw": "2.00 Å Human Ferric Aquomet-Haemoglobin MetHb Sextet S=5/2 Fe(III)-OH2 2.2261 Å 12-WL Co-Oximetry 0.385% RMSE & G6PD Deficiency Methylene Blue PGx Veto 39th 4D Rule G198"}, {"n": 194, "key": "3ks3", "pdb": "3KS3", "btn": "194 · Human Erythrocyte CA2 Zn2+ 0.90 Å #194!! 39th Sub-Å (3KS3)", "tag": "PDB: 3KS3 · 0.90 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 20000378) · 39th Sub-Å Human Erythrocyte Carbonic Anhydrase II (#194!!)", "title": "194 · Human Erythrocyte CA2 Zn2+ 0.90 Å #194!! 39th Sub-Å (3KS3)", "cats": ["all", "subangstrom", "gateg4", "organ"], "kw": "0.90 Å 39th Sub-Ångström Human Erythrocyte Carbonic Anhydrase II CA2 Tetrahedral Zn2+ Bohr-Effect Acid-Base ABG Co-Oximetry Coupling Rule G198"}, {"n": 195, "key": "4lb3", "pdb": "4LB3", "btn": "195 · Landmark Human AKR1B1 + NADP+ 0.80 Å #195!! 40th Sub-Å (4LB3)", "tag": "PDB: 4LB3 · 0.80 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 23988122) · Landmark 195th PDB & 40th Sub-Å Human AKR1B1 (#195!!)", "title": "195 · Landmark Human AKR1B1 + NADP+ 0.80 Å #195!! 40th Sub-Å (4LB3)", "cats": ["all", "subangstrom", "organ"], "kw": "0.80 Å Landmark 195th PDB & 40th Sub-Ångström Human Aldose Reductase AKR1B1 + NADP+ 64q 3D OTOC(2) Stalls OBP 45/48 Slices 4.58-nat MPS Wall 900/900 Parity +£146.34B/yr Shadow & Receipt #72 ae87201a Rule G200"}, {"n": 196, "key": "8tsk", "pdb": "8TSK", "btn": "196 · Human Mitochondrial LIAS Dual-[4Fe-4S] Cubanes 1.58 Å + 40th 4D #196! (8TSK)", "tag": "PDB: 8TSK · 1.58 Å X-Ray + 40th 310.15 K 4D (PMID 40640146) · Human LIAS Dual-[4Fe-4S] Cubanes (#196!)", "title": "196 · Human Mitochondrial LIAS Dual-[4Fe-4S] Cubanes 1.58 Å + 40th 4D #196! (8TSK)", "cats": ["all", "gateg4", "pgx", "organ"], "kw": "1.58 Å Human Mitochondrial Lipoyl Synthase LIAS Dual-[4Fe-4S] Tetrahedral K4 Cubanes SF4 401 2.7214 Å SF4 402 2.7663 Å 64q 72q SC-OO-TR-SqTTN +35.56 mHa vs 1D MPS-512 Cross-Heron 1.6844 mHa Mol* Annotated NHS R89 DPYD Rule G201"}, {"n": 197, "key": "3hcn", "pdb": "3HCN", "btn": "197 · Human Ferrochelatase FECH [2Fe-2S] + Heme 1.60 Å + 41st 4D #197! (3HCN)", "tag": "PDB: 3HCN · 1.60 Å X-Ray + 41st 310.15 K 4D (PMID 19703464) · Human Ferrochelatase FECH [2Fe-2S] + HEM (#197!)", "title": "197 · Human Ferrochelatase FECH [2Fe-2S] + Heme 1.60 Å + 41st 4D #197! (3HCN)", "cats": ["all", "gateg4", "organ"], "kw": "1.60 Å Human Mitochondrial Ferrochelatase FECH [2Fe-2S] Fe-Fe 2.7307 Å Protoporphyrin IX Heme Insertion Erythropoietic Protoporphyria Rule G201"}, {"n": 198, "key": "3ew0", "pdb": "3EW0", "btn": "198 · Human CISD1 / mitoNEET 4Fe Homodimer 1.40 Å + 42nd 4D! #198! (3EW0)", "tag": "PDB: 3EW0 · 1.40 Å X-Ray + 42nd 310.15 K 4D! (PMID 19574633) · Human CISD1 / mitoNEET 3Cys:1His 4Fe Dimer (#198!)", "title": "198 · Human CISD1 / mitoNEET 4Fe Homodimer 1.40 Å + 42nd 4D! #198! (3EW0)", "cats": ["all", "gateg4", "organ"], "kw": "1.40 Å Human Outer-Mitochondrial CISD1 mitoNEET Homodimer Inter-Cluster 15.9093 Å Wolfram Syndrome 2 Ferroptosis Haiqu SU(2) Equivariant Dimer"}, {"n": 199, "key": "2qxw", "pdb": "2QXW", "btn": "199 · Perdeuterated Human AKR1B1 0.80 Å #199!! 41st Sub-Å (2QXW)", "tag": "PDB: 2QXW · 0.80 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 18250329) · 41st Sub-Å Perdeuterated Human AKR1B1 (#199!!)", "title": "199 · Perdeuterated Human AKR1B1 0.80 Å #199!! 41st Sub-Å (2QXW)", "cats": ["all", "subangstrom", "gateg4", "organ"], "kw": "0.80 Å 41st Sub-Ångström Perdeuterated Human Aldose Reductase AKR1B1 Mobile Proton 64q Off-Half-Filling U1-CC-QE4 Butterfly 1000x Shot Gain 25575x CMI Blowup 31/36 OBP Stall Zenodo 61.4 MHz 2.42x Rule G202"}, {"n": 200, "key": "5emb", "pdb": "5EMB", "btn": "200 · Bicentennial Human SNX27 PDZ Retromer 0.85 Å #200!! 42nd Sub-Å (5EMB)", "tag": "PDB: 5EMB · 0.85 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 27595347) · Bicentennial 200th PDB & 42nd Sub-Å Human SNX27 PDZ (#200!!)", "title": "200 · Bicentennial Human SNX27 PDZ Retromer 0.85 Å #200!! 42nd Sub-Å (5EMB)", "cats": ["all", "subangstrom", "gateg4", "organ"], "kw": "0.85 Å Bicentennial 200th PDB & 42nd Sub-Ångström Human SNX27 PDZ Endosomal Retromer 52q Non-Planar tw=19 Cubic HUBO Live H2-1LE .wasm NL-HDQI 1.000 vs 0.471 BP 925/925 Parity +£155.12B/yr Shadow & Receipt #73 529346f6 Rules G203 G204"}, {"n": 201, "key": "1oga", "pdb": "1OGA", "btn": "201 · Human JM22 CD8+ TCR + HLA-A*02:01 MP(58-66) 1.40 Å #201! 43rd 4D (1OGA)", "tag": "PDB: 1OGA · 1.40 Å X-Ray (PMID 12796775) · Human JM22 CD8+ TCR + HLA-A*02:01 Influenza MP(58-66) (#201! · 43rd 4D)", "title": "201 · Human JM22 CD8+ TCR + HLA-A*02:01 MP(58-66) 1.40 Å #201! 43rd 4D (1OGA)", "cats": ["all", "pgx", "organ"], "kw": "1.40 Å 201st PDB & 43rd 310.15 K 4D Human JM22 CD8+ T-Cell Receptor + HLA-A*02:01 GILGFVFTL CDR3beta Peg-Notch Real 10x Human PBMC 3k 512-Bit Tessa-QOS 96.50% West-64q & 96.57% East-64q Rule G207"}, {"n": 202, "key": "5ggs", "pdb": "5GGS", "btn": "202 · Human PD-1 + Pembrolizumab Fab Checkpoint 2.00 Å #202! 44th 4D (5GGS)", "tag": "PDB: 5GGS · 2.00 Å X-Ray (PMID 27796306) · Human PD-1 Ectodomain + Pembrolizumab Fab Checkpoint (#202! · 44th 4D)", "title": "202 · Human PD-1 + Pembrolizumab Fab Checkpoint 2.00 Å #202! 44th 4D (5GGS)", "cats": ["all", "pgx", "organ"], "kw": "2.00 Å 202nd PDB & 44th 310.15 K 4D Human PD-1 PDCD1 + Pembrolizumab Fab C-prime-D & FG Loops Live 100q ibm_kingston TISCH2 Single-Cell Responder 77.74% & Theorem 6 Donor Drift +23.85 pp NICE TA997 irAE Hold Rule G206"}, {"n": 203, "key": "2bnr", "pdb": "2BNR", "btn": "203 · Human 1G4 TCR + HLA-A*02:01 NY-ESO-1 1.90 Å #203! 45th 4D (2BNR)", "tag": "PDB: 2BNR · 1.90 Å X-Ray (PMID 15837811) · Human 1G4 TCR + HLA-A*02:01 NY-ESO-1 Cancer-Testis Antigen (#203! · 45th 4D)", "title": "203 · Human 1G4 TCR + HLA-A*02:01 NY-ESO-1 1.90 Å #203! 45th 4D (2BNR)", "cats": ["all", "pgx", "organ"], "kw": "1.90 Å 203rd PDB & Landmark 45th 310.15 K 4D Human 1G4 TCR + HLA-A*02:01 NY-ESO-1 SLLMWITQC Met4-Trp5 Tumour Arch Adoptive Cellular Therapy Cardiac Titin Cross-Reactivity Veto Rule G207"}, {"n": 204, "key": "2o9s", "pdb": "2O9S", "btn": "204 · Sub-Å Human SORBS1 / Ponsin SH3 Synapse 0.83 Å #204!! 43rd Sub-Å (2O9S)", "tag": "PDB: 2O9S · 0.83 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 17462669) · 43rd Sub-Å Human SORBS1 / Ponsin Third SH3 Domain (#204!!)", "title": "204 · Sub-Å Human SORBS1 / Ponsin SH3 Synapse 0.83 Å #204!! 43rd Sub-Å (2O9S)", "cats": ["all", "subangstrom", "organ"], "kw": "0.83 Å 204th PDB & 43rd Sub-Ångström Human SORBS1 Ponsin Third SH3 Domain Paxillin Vinculin Immune-Synapse Focal Adhesion Real 10x Human PBMC 3k 98.20% Streaming PCA Explained Variance 60.54x"}, {"n": 205, "key": "2j8t", "pdb": "2J8T", "btn": "205 · Landmark Human AKR1B1 + Citrate Safety-Belt 0.82 Å #205!! 44th Sub-Å (2J8T)", "tag": "PDB: 2J8T · 0.82 Å SUB-ÅNGSTRÖM X-Ray!! (PMID 17505104) · Landmark 205th PDB & 44th Sub-Å Human AKR1B1 + Citrate (#205!!)", "title": "205 · Landmark Human AKR1B1 + Citrate Safety-Belt 0.82 Å #205!! 44th Sub-Å (2J8T)", "cats": ["all", "subangstrom", "gateg4", "organ"], "kw": "0.82 Å Landmark 205th PDB & 44th Sub-Ångström Human Aldose Reductase AKR1B1 + Citrate Safety-Belt Loop Open Complex IBM Heron r2 Tessa-QOS 128.0x Memory Compression 950/950 Parity +£164.06B/yr Shadow & Receipt #74 71d70726 Rules G205 G208"}];

  const OCQ_DOC_INDEX = [{"key": "v6_5_ibm_heron_tessa_qos_205pdb_companion", "btnId": "tab-doc-v65", "title": "⚛ Paper LI (51st Paper / 56th Doc! · Receipt #74): v6.5 Toward Clinical Quantum Advantage — IBM Heron r2 Tessellated Oracle Sketching, 512-Bit Single-Cell Shadows on Real 10x Human PBMC 3k & TISCH2 PD-1 (128× Memory Cut), 950/950 Parity, +£164.06B/yr Shadow & 205-PDB (10 pp.)"}, {"key": "v6_4_six_platform_convergent_200pdb_companion", "btnId": "tab-doc-v64", "title": "⚛ Paper L (50th Paper / 55th Doc! · Receipt #73): v6.4 Toward Clinical Quantum Advantage — Six-Platform SC-OO-TR-SqTTN on 8TSK [4Fe-4S] Cubanes, Off-Half-Filling U(1) Butterfly QE4, Live .wasm NL-HDQI, Chromobius-Iceberg QEC, 925/925 Parity, +£155.12B/yr Shadow & Bicentennial 200-PDB (10 pp.)"}, {"key": "v6_3_intractable_56q_72q_wetlab_companion", "btnId": "tab-doc-v63", "title": "⚛ Paper XLIX (54th! · Receipt #72): v6.3 Toward Clinical Quantum Advantage — Intractable 56q/72q DysHb SKQD-DMFT vs DMRG(512), Real Wet-Lab 61.4/43 MHz NMR & 12-WL Co-Ox (0.385%), 900/900 Parity, +£146.34B/yr Shadow & 0.80 Å 195-PDB (10 pp.)"}, {"key": "v6_2_hidden_cqa_otoc_skqd_dqi_companion", "btnId": "tab-doc-v62", "title": "⚛ Paper XLVIII (53rd! · Receipt #71): v6.2 Toward Clinical Quantum Advantage — Anti-Spoofing OTOC(2) Echoes, 2DN1 Fe-Heme SKQD-DMFT (10.15×), [15,5,7] Algebraic DQI, Quantinuum v26.2, 875/875 Parity, +£137.70B/yr Shadow & 0.79 Å 190-PDB (10 pp.)"}, {"key": "v6_1_platonic_reasoning_medgemma2_companion", "btnId": "tab-doc-v61", "title": "🧠 Paper XLVII (52nd! · Receipt #70): v6.1 Zero-Paired-Training Platonic Clinical-Quantum Reasoning — MedGemma 2 5-Hypothesis Reader, k=10 TypiClust, 850/850 Parity, +£129.20B/yr Shadow & 0.84 Å 185-PDB (10 pp.)"}, {"key": "v6_0_oncology_medgemma2_dual_heron_companion", "btnId": "tab-doc-v60", "title": "🧬 Paper XLVI (51st! · Receipt #69): v6.0 Toward Oncology Quantum Advantage — MedGemma 2 x Dual-Heron PySCF & Identical-Recovery 60q SQD/QTDA, 825/825 Parity, 21 Cancer Alliances & 0.922 Å 180-PDB (10 pp.)"}, {"key": "v5_9_qtda_cellgemma_dual_heron_companion", "btnId": "tab-doc-v59", "title": "🧬 Paper XLV (50th Doc! · Receipt #68): v5.9 Clinical Quantum Advantage for QTDA & CellGemma, Dual-Heron 60q/100q SB-SUSY Hodge, 800/800 Parity, +£112.78B/yr & 0.94 Å #175!! 4QB3 (10 pp.)"}, {"key": "clinical_quantum_advantage_exec_summary_1p", "btnId": "tab-doc-exec1p", "title": "📋 1-Page Boardroom Executive Summary (49th!): Clinical Quantum Advantage Without the Hype — 5,126 Rejections to Dual-156q IBM Proof (1 p.)"}, {"key": "v5_8_dyson_5127_dual_heron_utility_companion", "btnId": "tab-doc-v58", "title": "🔬 Paper XLIV (48th! · Receipt #67): v5.8 Empirical Clinical Quantum Advantage via Dyson 5,127 Funnel, Dual-Heron 60q/100q, 775/775, >+£105.62B/yr & 0.78 Å 170-PDB + 24 4D (10 pp.)"}, {"key": "v5_7_quad_pillar_ibm_heron_nexus_zx_qcm_companion", "btnId": "tab-doc-v57", "title": "🌌 Paper XLIII (47th! · Receipt #66): v5.7 Live 156q IBM Heron r2 QPU, 15-Backend Nexus (56q 1.000 EiB MPS), ZX/Actias/QCM, 0.85 Å 165-PDB, 750/750 & >+£98.67B/yr (10 pp.)"}, {"key": "v5_6_quantinuum_nexus_dqi_comb_qec_companion", "btnId": "tab-doc-v56", "title": "🌌 Paper XLII (46th! · Receipt #65): v5.6 725/725 Parity, >+£91.81B/yr, 0.75 Å 160-PDB + 18 4D, 4,816 Evals, Live 0.0-HQC Quantinuum Nexus DQI, MCMR Comb (TV=0.0304) & [[8,3,2]] QEC (10 pp.)"}, {"key": "v5_5_endometriosis_20gb_robi_qib_companion", "btnId": "tab-doc-v55", "title": "🌌 Paper XLI (45th! · Receipt #64): v5.5 700/700 Parity, >+£85.29B/yr, 0.76 Å 155-PDB + 15 4D, 4,704 Evals, 20 GB Endo Atlas, QUOPS & 1.65Ri-QiB 3EQM (10 pp.)"}, {"key": "v5_4_sesquicentennial_150pdb_yobi_qib_companion", "btnId": "tab-doc-v54", "title": "🌌 Paper XL (44th! · Receipt #63): v5.4 675/675 Parity, >+£78.85B/yr, 0.85 Å 150-PDB + 12 4D, 4,592 Evals, DQI, 1.69Yi-QiB GQSP+AFT & Shadow-Lindblad (10 pp.)"}, {"key": "v5_3_cellgemma_zebi_qib_4d_oncology_companion", "btnId": "tab-doc-v53", "title": "🌌 Paper XXXIX (43rd! · Receipt #62): v5.3 650/650 Parity, >+£72.60B/yr, 0.90 Å 145-PDB + 9 4D, 4,480 Evals, CellGemma, 7.04Zi-QiB qDRIFT+rQPE & 4q DFS (10 pp.)"}, {"key": "v5_2_exa_qib_superradiance_quantum_memory_companion", "btnId": "tab-doc-v52", "title": "🌌 Paper XXXVIII (42nd! · Receipt #61): v5.2 625/625 (25²) Parity, >+£66.03B/yr, 0.87 Å 140-PDB + 6 4D, 4,368 Evals, 2.17E-QiB rQPE, Superradiance & Bell Memory (10 pp.)"}, {"key": "v5_1_feynman_4d_spacetime_world_model_companion", "btnId": "tab-doc-v51", "title": "🌌 Paper XXXVII (41st! · Receipt #60): v5.1 600/600 Parity, >+£60.20B/yr, 0.80 Å 135-PDB + 310K 4D, 4,256 Evals & 8.89P-QiB 4D Schrodingerisation (10 pp.)"}, {"key": "v5_0_fifth_gen_non_abelian_tera_qib_nhs_summit_companion", "btnId": "tab-doc-v50", "title": "🏆 Paper XXXVI (40th! · Receipt #59): v5.0 575/575 Parity, >+£54.57B/yr, 0.73 Å 130-PDB, 4,144 Evals & Transversal FTQC 3,325× / 36.48T-QiB (10 pp.)"}, {"key": "v4_9_single_shot_qldpc_scars_qtur_nhs_rescue_companion", "btnId": "tab-doc-v49", "title": "⚡ Paper XXXV (39th! · Receipt #58): v4.9 550/550 Parity, >+£49.30B/yr, 0.75 Å 125-PDB, 4,032 Evals & Single-Shot qLDPC 279× / 9.64G-QiB (10 pp.)"}, {"key": "v4_8_recovery_magic_cultivation_planetary_companion", "btnId": "tab-doc-v48", "title": "⚡ Paper XXXIV (38th! · Receipt #57): v4.8 530/530 Parity, >+£44.49B/yr, 0.85 Å 120-PDB, 3,920 Evals & MSC 9,414q / 39.86M-QiB (10 pp.)"}, {"key": "v4_7_holobiont_qldpc_genomic_organ_convergence_companion", "btnId": "tab-doc-v47", "title": "🌊 Paper XXXIII (37th! · Receipt #56): v4.7 515/515 Parity, >+£40.23B/yr, 0.85 Å 115-PDB, 3,808 Evals & BB-qLDPC / 165kQiB (10 pp.)"}, {"key": "v4_6_continuum_cancer_leder_limb_companion", "btnId": "tab-doc-v46", "title": "🌌 Paper XXXII (36th! · Receipt #55): v4.6 500/500 Parity, >+£36.27B/yr, 0.86 Å 110-PDB, 3,696 Evals & 915L NEO / 688 QiB (10 pp.)"}, {"key": "v4_5_quettibyte_cvd_child_prehab_companion", "btnId": "tab-doc-v45", "title": "🚀 Paper XXXI (35th! · Receipt #54): v4.5 475/475 Parity, >+£32.78B/yr, 0.95 Å 105-PDB, 3,584 Evals & 2.88 QiB CVD/Child/Prehab (10 pp.)"}, {"key": "v4_4_centennial_mental_copd_bbv_b12_companion", "btnId": "tab-doc-v44", "title": "🏛 Paper XXX (34th! · Receipt #53): v4.4 460/460 Parity, 0.72 Å 100-PDB, 3,472 Evals & 12.39 RiB Mental/COPD/BBV/B12 (10 pp.)"}, {"key": "v4_3_kidney_pain_limb_sight_companion", "btnId": "tab-doc-v43", "title": "🫘 Paper XXIX (33rd! · Receipt #52): v4.3 445/445 Parity, 0.66 Å 95-PDB, 3,360 Evals & 53.61 YiB Kidney/Pain/Sight (10 pp.)"}, {"key": "v4_2_stroke_liver_cognitive_companion", "btnId": "tab-doc-v42", "title": "🧠 Paper XXVIII (32nd! · Receipt #51): v4.2 430/430 Parity, 90-PDB, 3,248 Evals & 3.49 YiB Stroke/Liver/Cog (10 pp.)"}, {"key": "v4_1_heart_failure_continuum_companion", "btnId": "tab-doc-v41", "title": "❤️ Paper XXVII (31st! · Receipt #50): v4.1 415/415 Parity, 85-PDB, 3,136 Evals & 233.58 ZiB Heart Failure (10 pp.)"}, {"key": "v4_0_sepsis_autoimmune_anticoagulation_companion", "btnId": "tab-doc-v40", "title": "🚨 Paper XXVI (30th!): v4.0 400/400 Parity, 80-PDB, 3,024 Evals & 15.28 ZiB Sepsis/MTX/Warfarin (10 pp.)"}, {"key": "v3_9_pharmacy_parkinsons_prostate_companion", "btnId": "tab-doc-v39", "title": "🏆 Paper XXV: v3.9 7/7 Pharmacy First, Parkinson's QM/MM & >1 ZiB Prostate (10 pp.)"}, {"key": "v3_8_uti_sight_epilepsy_companion", "btnId": "tab-doc-v38", "title": "⚡ Paper XXIV: v3.8 70-PDB & G1–G100 Pharmacy First UTI, Sight-Loss & NEGF Epilepsy (10 pp.)"}, {"key": "v3_7_thyroid_gout_gastro_companion", "btnId": "tab-doc-v37", "title": "🧬 Paper XXIII: v3.7 65-PDB Löwdin Thyroid, Schrieffer-Wolff Gout & Fukui GI (10 pp.)"}, {"key": "v3_6_dental_sleep_migraine_companion", "btnId": "tab-doc-v36", "title": "🦷 Paper XXII: v3.6 60-PDB Dental SDF, Floquet Sleep & Pulay CGRP (10 pp.)"}, {"key": "v3_5_addiction_overdose_companion", "btnId": "tab-doc-v35", "title": "🛡 Paper XXI: v3.5 Addiction, Ghost CP-MP2, Eckart & Naloxone (10 pp.)"}, {"key": "v3_4_womens_lifecourse_companion", "btnId": "tab-doc-v34", "title": "🌸 Paper XX: v3.4 Women's Lifecourse, [4Fe-4S] Iron & LBHB (10 pp.)"}, {"key": "v3_3_immunoprevention_companion", "btnId": "tab-doc-v33", "title": "💉 Paper XIX: v3.3 Immunoprevention, Cold-Chain & ENAQT (10 pp.)"}, {"key": "v3_2_msk_bone_companion", "btnId": "tab-doc-v32", "title": "🦴 Paper XVIII: v3.2 Quantum MSK, Vitamin D & ³¹P Bone (10 pp.)"}, {"key": "v3_1_water_nutrition_companion", "btnId": "tab-doc-v31", "title": "💧 Paper XVII: v3.1 Water, PFAS & Nutritional PCET (10 pp.)"}, {"key": "v3_0_exposome_companion", "btnId": "tab-doc-v30", "title": "🌬 Paper XVI: v3.0 Spin Exposome, Chronobiology & Q-Breath (10 pp.)"}, {"key": "v2_9_lifecourse_companion", "btnId": "tab-doc-v29", "title": "🧬 Paper XV: v2.9 Lifecourse World Model, HIPS & Clinker-UK (10 pp.)"}, {"key": "v2_8_rigorous_qtda_companion", "btnId": "tab-doc-v28", "title": "🌐 Paper XIV: v2.8 Rigorous QTDA, ACQ & MLTC (10 pp.)"}, {"key": "v2_7_nine_pillar_companion", "btnId": "tab-doc-v27", "title": "🏛 Paper XIII: v2.7 9-Pillar DQML & PQC (10 pp.)"}, {"key": "nine_pillars_grant_dossier", "btnId": "tab-doc-dossier9", "title": "📄 9-Pillar Grant Dossier (2 pp.)"}, {"key": "v2_6_qtda_workforce_companion", "btnId": "tab-doc-v26", "title": "🌐 Paper XII: v2.6 QTDA & Workforce (10 pp.)"}, {"key": "v2_5_photobiology_qoct_companion", "btnId": "tab-doc-v25", "title": "☀ Paper XI: v2.5 Photobiology & HOM Q-OCT (11 pp.)"}, {"key": "v2_4_relativistic_sabre_companion", "btnId": "tab-doc-v24", "title": "⚛ Paper X: v2.4 Relativistic Pt & SABRE MRI (10 pp.)"}, {"key": "v2_3_tunnelling_nv_companion", "btnId": "tab-doc-v23", "title": "💎 Paper IX: v2.3 Tunnelling & NV⁻ Biosensing (10 pp.)"}, {"key": "v2_2_lifecourse_photonics_companion", "btnId": "tab-doc-v22", "title": "🧬 Paper VIII: v2.2 Lifecourse & Photonics (10 pp.)"}, {"key": "v2_1_amr_opm_companion", "btnId": "tab-doc-v21", "title": "🦠 Paper VII: v2.1 AMR & OPM (10 pp.)"}, {"key": "v2_molecules_companion", "btnId": "tab-doc-v20", "title": "⚛ Paper VI: v2.0 Molecules→NHC (10 pp.)"}, {"key": "cp1350_companion", "btnId": "tab-doc-cp1350", "title": "🏛 Paper V: CP 1350 & 5/5 Core20PLUS5 (13 pp.)"}, {"key": "nandatown_companion", "btnId": "tab-doc-nandatown", "title": "⛵ Paper IV: NandaTown & HAL (12 pp.)"}, {"key": "trial_protocol", "btnId": "tab-doc-protocol", "title": "🧪 Protocol III: NHS Stepped-Wedge & OpenSAFELY (11 pp.)"}, {"key": "moth_companion", "btnId": "tab-doc-moth", "title": "🦋 Paper II: Moth × Tessa Study (12 pp.)"}, {"key": "opencareq", "btnId": "tab-doc-opencareq", "title": "📘 Paper I: Monograph (21 pp.)"}, {"key": "clinician_briefing", "btnId": "tab-doc-briefing", "title": "🩺 Clinician 2-Page Guide"}, {"key": "patient_ppi_leaflet", "btnId": "tab-doc-ppi", "title": "🤝 Patient PPI 1-Page"}, {"key": "lean_canvas_poster", "btnId": "tab-doc-poster", "title": "🖼 A3 Lean Canvas Poster"}];

  const OCQ_STUDIO_INDEX = [{"title": "⚛ v6.5 Toward Clinical Quantum Advantage: IBM Heron r2 Tessa-QOS, 512-Bit Single-Cell Interferometric Shadows & 205-PDB Studio", "sub": "Live 156q ibm_kingston West/East-64q 96.50%/96.57% (|dAcc|=0.069 pp) · +30.75 pp over Prop-1 Tessa · 128× Memory Cut · 60.54× PCA · 0.82 Å #205!! 2J8T & 2.00 Å #202! 5GGS · MSE Yr-1 -£12,400 BIA & +£8.94B/yr Shadow", "url": "ibm-heron-tessa-oracle-sketching-scrna-studio.html", "ver": "v6.5"}, {"title": "⚛ v6.4 Toward Clinical Quantum Advantage: Six-Platform SC-OO-SqTTN, Off-Half-Filling U1-QE4, Live .wasm NL-HDQI, Dual-QEC & Bicentennial 200-PDB Studio", "sub": "64q 8TSK |dE|=1.68 mHa (+35.6 mHa vs MPS-512) · 25,575× CMI · Live .wasm 1.000 vs 0.471 BP · 0.80 Å #199!! 2QXW & 0.85 Å #200!! 5EMB · MSE Yr-1 -£11,800 BIA & +£8.78B/yr Shadow", "url": "convergent-six-platform-200pdb-cqa-studio.html", "ver": "v6.4"}, {"title": "⚛ v6.3 Toward Clinical Quantum Advantage: Intractable 56q/72q SKQD-DMFT, Real Wet-Lab NMR/Co-Ox, 56q SelenePlus & 195-PDB Studio", "sub": "72q |dE|=19.01 mHa (39.88× vs MaxEnt) · 0.385% 12-WL Co-Ox (45.48×) · Zenodo 61.4/43 MHz NMR · 0.80 Å #195!! 4LB3 · MSE Yr-1 -£11,200 BIA & +£8.64B/yr Shadow", "url": "intractable-56q-72q-wetlab-cqa-studio.html", "ver": "v6.3"}, {"title": "⚛ v6.2 Toward Clinical Quantum Advantage: Anti-Spoofing OTOC(2), 2DN1 SKQD-DMFT, Algebraic DQI, Quantinuum v26.2 & 190-PDB Studio", "sub": "1,536 Funnel (40/44 OBP Stalled) · 10.15× SKQD-DMFT · [15,5,7] DQI 0.800 · 0.79 Å #190!! 7R2H · MSE Yr-1 -£9,540 BIA & +£8.50B/yr Shadow", "url": "hidden-cqa-anti-spoofing-studio.html", "ver": "v6.2"}, {"title": "🧠 v6.1 Platonic Clinical-Quantum Reasoning x MedGemma 2 & 185-PDB Studio", "sub": "k=10 TypiClust (0 Patient Weights) · 18 Certified Directions · Auto-Abstain · 0.84 Å #185!! 7G0Z · +£8.32B/yr SDE", "url": "platonic-reasoning-medgemma2-studio.html", "ver": "v6.1"}, {"title": "🧬 v6.0 Toward Oncology Quantum Advantage: MedGemma 2 x Dual-Heron & 180-PDB Studio", "sub": "PySCF CASCI 0.861 mHa · Zero-Oracle Identical-Recovery 60q SQD/QTDA · 0.922 Å #180!! 6TE2 · 21 Cancer Alliances", "url": "oncology-quantum-utility-medgemma2-cta-studio.html", "ver": "v6.0"}, {"title": "🧬 v5.9 Clinical Quantum Advantage for QTDA & CellGemma: Dyson 1,050 Funnel, Dual-Heron 60q/100q SB-SUSY Hodge (736.97 PiB, +32.77 Gap), +£112.78B/yr & 0.94 Å #175!! Studio", "sub": "1,049 Falsified -> #1,050 60q CellGemma x MLTC SB-SUSY-QTDA · 100q Witten Echo + [[4,2,2]] QED & DLN · 175 PDBs (32 Sub-Å · 27 4D) · 800/800 Parity · Receipt #68", "url": "qtda-cellgemma-dual-heron-hodge-studio.html", "ver": "v5.9"}, {"title": "🔬 v5.8 Empirical Clinical Quantum Advantage: Dyson 5,127 Funnel, Dual-Heron 60q/100q (ibm_kingston + ibm_fez 14s), >+£105.62B/yr & 0.78 Å #170!! Studio", "sub": "5,126 Falsified -> #5,127 8TRW LIAS · +71.60 mHa over CISD · |dE|=0.499 mHa · 100q 16 QiB Echo · 170 PDBs + 24 4D · Receipt #67", "url": "dyson-5127-prototype-funnel-and-dual-heron-utility.html", "ver": "v5.8"}, {"title": "🎸 v5.7 Live 156q IBM Heron r2 QPU, 15-Backend Nexus (56q 1.000 EiB MPS), ZX/Actias/QCM WebAudio Synth & 0.85 Å 165-PDB Studio", "sub": "ibm_marrakesh SQD 0.036 mHa · 11/11 Hosted 0.00 HQC Nexus · 119B .wasm · WebAudio Actias Guitar & Bell Duet · 750/750 · >+£98.67B/yr · Receipt #66", "url": "tri-stack-ibm-qpu-nexus-15backend-zx-and-qcm.html", "ver": "v5.7"}, {"title": "🌌 v5.6 Quantinuum Nexus Live Cloud Execution: 20q BCH DQI, Dual-Compiler MCMR Comb (TV=0.0304), 18q/48q [[8,3,2]] QEC & 0-Ancilla Shadow Studio (160 PDBs + 18 310K 4D · 0.75 Å 2WFJ · >+£91.81B/yr)", "sub": "Live 16-Frame 310.15 K 3Dmol Player (2WFJ/3NXU/1OG5) · 11 Live 0.0-HQC Nexus Jobs · 4.971× QCCD Cut · p_L = 0.0 < p_2 · 0.21 mHa Shadow · Rules G169–G172", "url": "quantinuum-nexus-dqi-comb-qec-and-shadow-spectroscopy.html", "ver": "v5.6"}, {"title": "🌌 v5.5 20 GB Multi-Modal Endometriosis Atlas, QUOPS, 1.65 Ronnibi-QiB CYP19A1 & 4D Ureteric/P2X3 Studio (155 PDBs + 15 310K 4D · 0.76 Å 4LBS · >+£85.29B/yr)", "sub": "Live 16-Frame 310.15 K 3Dmol Player (4LBS/3EQM/1SQN) · 77,917 scRNA + 12.68M CyTOF + 706 MRI · QUOPS Q=512 · 1.65Ri-QiB 3EQM · TA996 Linzagolix · Rules G165–G168", "url": "endometriosis-20gb-atlas-robi-qib-and-4d-pelvic-rescue.html", "ver": "v5.5"}, {"title": "🌌 v5.4 Sesquicentennial 150-PDB, 1.69 Yobi-QiB GQSP+AFT, DQI & Shadow-Lindblad Studio (150 PDBs + 12 310K 4D · 5ZE3 LOXL2 · >+£78.85B/yr)", "sub": "Live 16-Frame 310.15 K 3Dmol Player (5VZ4/5ZE3/2FMA) · Jordan-Babbush DQI · BF-DCQO · 1.69Yi-QiB GQSP+AFT · 0a Shadow + 1a Lindblad EP2 · Rules G161–G164", "url": "sesquicentennial-150pdb-yobi-qib-maternal-lung-sensory.html", "ver": "v5.4"}, {"title": "🌌 v5.3 CellGemma, 7.04 Zebi-QiB qDRIFT+rQPE & 4D Oncology Studio (145 PDBs + 9 310K 4D · 6BE6 ADAM10 · >+£72.60B/yr)", "sub": "Live 16-Frame 310.15 K 3Dmol Player (6FNF/6BE6/5GJI) · CellGemma Safetensors · Quantum W1 (4.0×) · 7.04Zi-QiB qDRIFT+rQPE · 4q Singlet DFS · Rules G157–G160", "url": "cellgemma-perturbation-zebi-qib-and-4d-oncology.html", "ver": "v5.3"}, {"title": "🌌 v5.2 Exa-QiB rQPE, Dicke Superradiance & Quantum-Memory Studio (140 PDBs + 6 310K 4D · 2.17E-QiB 4ENZ · >+£66.03B/yr)", "sub": "Live 16-Frame 310.15 K 3Dmol Player (4ENZ/5P9J/4TKJ) · 15.59× Tryptophan Superradiance · 1-Ancilla rQPE · 5,825× Bell Memory · Rules G153–G156", "url": "exa-qib-superradiance-quantum-memory-and-nhs-rescue.html", "ver": "v5.2"}, {"title": "🌌 v5.1 4D Feynman Spacetime World Model Studio (135 PDBs + 310K 4D · 8.89P-QiB 3E6I · >+£60.20B/yr)", "sub": "Live 16-Frame 310.15 K 3Dmol Player · 4D-CT Proton Bragg DIBH · Zone-3 Schrodingerisation & 42-ICB Stroke Light-Cone", "url": "feynman-4d-spacetime-world-model-and-nhs-lightcone.html", "ver": "v5.1"}, {"title": "🏆 v5.0 Fifth-Gen Summit Studio (130 PDBs · Non-Abelian D4 · 36.48T-QiB 5MFA)", "sub": "CAR-T/Venetoclax/CG151 · 9,891q Transversal FTQC ICU ARDS/Airway · Liouvillian & 0.73 Å 1R6J", "url": "fifth-gen-non-abelian-tera-qib-and-nhs-summit.html", "ver": "v5.0"}, {"title": "⚡ v4.9 Third Blue Ocean Studio (125 PDBs · Single-Shot qLDPC 279× · 9.64G-QiB 2C9V)", "sub": "PXP Scars PERIPrem · 9,990q Single-Shot Stroke/ICH/aSAH · Coherent QTUR & 0.75 Å 2WFI", "url": "single-shot-qldpc-quantum-scars-and-nhs-rescue.html", "ver": "v4.9"}, {"title": "⚡ v4.8 Second Blue Ocean Studio (120 PDBs · MSC 9,414q · 39.86M-QiB 2W72)", "sub": "Petz Recovery <=3h TXA/NHSBT Ro · Gidney MSC BRCA/NG243/ICI · Stein/QFI & 0.85 Å 7AOT", "url": "quantum-recovery-magic-cultivation-and-planetary-precision.html", "ver": "v4.8"}, {"title": "🌊 v4.7 Blue Ocean Convergence Studio (115 PDBs · BB-qLDPC · 165kQiB 4EZF)", "sub": "Anshu O(log M) Holobiont FMT/TMAO · Day-0 SMA/HFE NHSBT · O(1) LOCC & 0.85 Å 4O8H", "url": "quantum-holobiont-genomic-organ-convergence.html", "ver": "v4.7"}, {"title": "🌌 v4.6 Continuum & Half-Millennium Studio (110 PDBs · 915L NEO · 688 QiB 2AEB)", "sub": "First-Quantized NEO TLHC/Lynch · CKBG KMS LeDeR/MEED · Bell/qDRIFT PAD & 0.86 Å 3ZSJ", "url": "quantum-continuum-cancer-leder-limb.html", "ver": "v4.6"}, {"title": "🚀 v4.5 Quettibyte Summit Studio (105 PDBs · 2.88 QiB FTMT · >+£30B/yr)", "sub": "CG71 FH/PCSK9/Lp(a)/Colchicine · LEAP Allergy & ELSA T1D · 0.95 Å 5E7W Insulin & Prehab", "url": "quantum-quettibyte-cvd-child-prehab.html", "ver": "v4.5"}, {"title": "🏛 v4.4 Centennial Studio (100 PDBs · 12.39 RiB SOD1 · 0.72 Å 6S2M)", "sub": "GKSL NG222 Mental Health Taper · DF COPD SpO2 88-92% · Opt-Out BBV, B12 & G6PD", "url": "quantum-centennial-mental-copd-bbv-b12.html", "ver": "v4.4"}, {"title": "🫘 v4.3 Sub-Ångström Kidney, Pain, Falls & Sight Studio (95 PDBs · 0.66 Å 1US0)", "sub": "53.61 YiB Catalase LCU/QSP CKD · Eigenpath AQLS NG193/CG161 · QCELS Diabetic Foot/Sight", "url": "quantum-kidney-pain-and-limb-sight.html", "ver": "v4.3"}, {"title": "🧠 v4.2 Yobibyte Stroke, Liver & Cognitive Studio (90 PDBs · 3.49 YiB 4D1P)", "sub": "McLachlan VarQITE DG59 CYP2C19 · MLAE MASLD ELF · Szegedy SNAP NAC & ACHIEVE Dementia", "url": "quantum-stroke-liver-cognitive.html", "ver": "v4.2"}, {"title": "❤️ v4.1 Heart Failure Continuum Studio (85 PDBs · 233.58 ZiB 4OYN · Receipt #50)", "sub": "Carleman-QLBM & Q-SPH Valve/oHCM · ADAPT-VQE IRONMAN IV Iron · Domain-Wall STRONG-HF", "url": "quantum-heart-failure-continuum.html", "ver": "v4.1"}, {"title": "🚨 v4.0 Sepsis, Autoimmune & Anticoagulation Studio (80 PDBs · 15.28 ZiB MPO)", "sub": "Jarzynski-Crooks Sepsis/Anaphylaxis · SSH-Zak Weekly MTX & PANTS · Wigner Warfarin", "url": "quantum-sepsis-autoimmune-anticoagulation.html", "ver": "v4.0"}, {"title": "🏆 v3.9 7/7 NHS Pharmacy First, Parkinson's & Prostate Studio (75 PDBs · >1 ZiB)", "sub": "1-RDM/NBO PALACE Penicillin Delabeling · Warshel QM/MM NG71 On-Time · Bloch-Torrey mpMRI", "url": "quantum-pharmacy-parkinsons-prostate.html", "ver": "v3.9"}, {"title": "⚡ v3.8 Pharmacy First UTI, Sight-Loss & NEGF Epilepsy Studio (70 PDBs · G1-G100)", "sub": "Marcus-Jortner NG109 UTI · Dexter-PPP Glaucoma/AMD · Landauer NEGF Valproate PPP", "url": "quantum-uti-sight-epilepsy.html", "ver": "v3.8"}, {"title": "🧬 v3.7 Thyroid Löwdin, XOR Gout & Fukui GI Studio (65 PDBs)", "sub": "3c-4e Deiodinase NG145/TRUST · Schrieffer-Wolff Allopurinol/Azathioprine · H. pylori PPI", "url": "quantum-thyroid-gout-gastro.html", "ver": "v3.7"}, {"title": "🦷 v3.6 Dental SDF, Floquet Sleep & CGRP Migraine Studio (60 PDBs)", "sub": "Bloch-Ewald Fluorapatite & Ag+ SDF · Floquet OSA/Daridorexant · Pulay CGRP Gepants", "url": "quantum-dental-sleep-migraine.html", "ver": "v3.6"}, {"title": "🛡 v3.5 Addiction, Alcohol & Overdose Prevention Studio (55 PDBs)", "sub": "Boys-Bernardi Cytisine/Clozapine · Eckart Pabrinex-First · Feshbach Nitazene Naloxone", "url": "quantum-addiction-pain.html", "ver": "v3.5"}, {"title": "🌸 v3.4 Women's Lifecourse, [4Fe-4S] Iron & Menopause Studio (50 PDBs)", "sub": "Q48H Iron & NG12/NG88 · Sigma-Hole NK3R Fezolinetant · Colbert-Miller LBHB & Jess's Rule", "url": "quantum-womens-health.html", "ver": "v3.4"}, {"title": "💉 v3.3 Quantum Immunoprevention, Cold-Chain & ENAQT Studio (45 PDBs)", "sub": "RSV Prefusion & FcRn-YTE · mRNA 2'-OH Cold-Chain · Plenio-Huelga ENAQT & HPV 2040", "url": "quantum-immunoprevention-vaccines.html", "ver": "v3.3"}, {"title": "🦴 v3.2 Quantum MSK, Conical Vitamin D & 31P Bone Studio (40 PDBs)", "sub": "Berry Phase pi 7-DHC Fitzpatrick V-VI · [Mg2+]3 Zoledronate FLS · 0 mSv 31P-1H UTE", "url": "quantum-msk-bone.html", "ver": "v3.2"}, {"title": "💧 v3.1 Water Toxicology, PFAS & Nutritional PCET Studio (35 PDBs)", "sub": "SFX2C Pb2+ 6s2 Lone Pair & UKHSA PFAS · Doktorov Bosons · DHFR Folate/B12 2D PCET", "url": "quantum-water-nutrition.html", "ver": "v3.1"}, {"title": "🌬 v3.0 Spin Exposome, Chronobiology & Q-Breath Studio (30 PDBs)", "sub": "Jones-Hore Radical-Pair PM2.5 · Spohn NHS Shift-Work · Mid-IR QCL Breathomics", "url": "quantum-exposome-breathomics.html", "ver": "v3.0"}, {"title": "🧬 v2.9 Lifecourse Branching World Model, HIPS & Clinker-UK Studio", "sub": "7-Condition Competing Risks + SETD7 Memory · ISB1523 HIPS 0s Drift · SNOMED/dm+d Linker", "url": "lifecourse-world-model.html", "ver": "v2.9"}, {"title": "🌐 v2.8 Warsaw Quantum Seminar: Rigorous Persistent QTDA & MLTC", "sub": "Schur-Laplacian & Directed Flag Cascades · 10q SUSY & Chebyshev QSVT · ACQ CQRS", "url": "warsaw-quantum-2027.html", "ver": "v2.8"}, {"title": "🏛 v2.7 Nine-Pillar Sovereign Clinical Quantum, DQML & UK NCSC PQC", "sub": "Comb-PQK · 7-Region SDE Wire Knitting · Hybrid ML-KEM-768 + ML-DSA-65 CBOM", "url": "nine-pillars.html", "ver": "v2.7"}, {"title": "🛡 G1–G196 Clinical & Quantum Red-Team Safety Harness", "sub": "392 Paired Cases · 5,488 Evals · 1,793,095 Harms/yr Prevented · 0 Harms", "url": "harness.html", "ver": "Safety"}, {"title": "🩺 Plain-English Clinician, Pharmacist, PPI & NHS Lean Canvas Guide", "sub": "Zero-Equation 7-Layer Patient Story · Jargon Translator · Reading-Age 11-12 PPI", "url": "clinician-guide.html", "ver": "Guide"}, {"title": "📋 CSC-QT 36-Indicator DCB0129 / DCB0160 Safety Case Pack", "sub": "Oskrochi & Grimes (2026) Non-Scoring Profile · NHS 5x5 Risk Matrix · Bow-Tie CSCLint", "url": "safety-case.html", "ver": "DCB0129"}, {"title": "🧭 OPENCAREQ-SW-MSE 42-ICB Stepped-Wedge Trial & OpenSAFELY ehrQL", "sub": "HiGHS Stratified 25-PCN Allocation · Strong 2015 EVSI/ENBS · Stage-0 CCW/IPCW", "url": "trial-protocol.html", "ver": "Trial"}, {"title": "📦 Tri-Standard Quantum Card++ & CycloneDX 1.6 QBOM Explorer", "sub": "Everitt-Ji + NVIDIA Model Card++ + Dual-Regime FMEA · Compiled HUGR Binaries", "url": "quantum-card.html", "ver": "QBOM"}, {"title": "⚖ 5-ICB Anti-Goodhart Policy Challenge & SwarmWorld Leaderboard", "sub": "Dual HiGHS MILP Goodhart Theorem · Sealed ML-DSA-65 Scorecards & Trap Controls", "url": "challenge.html", "ver": "Bench"}, {"title": "🏠 OpenCareQ v6.5 Main Flagship Hub & Landmark 205-Crystal + 45 310K 4D 3Dmol Theater", "sub": "+£164.06B/yr Shadow Stack (42 ICBs · MSE QH8 BIA) · Inline PDF.js Reader · 205 RCSB PDBs (44 Sub-Å · 45 4D) · 74 Receipts", "url": "index.html", "ver": "Hub"}];

  const OCQ_SAFETY_INDEX = [{"code": "G193", "title": "Rule G193 · Benchtop 60 MHz NMR Shim-Drift (FWHM > 1.50 Hz) LC-MS/MS Reflex & NICE TA984 ATTR-CM Tafamidis Dimer Shield", "sub": "Holds 5-FU/FBAL NMR dosing on shim/echo drift for LC-MS/MS confirmation and routes destabilized TTR dimer echo ratios to NICE TA984 tafamidis (#186! 1AO6, #187! 1TTA)", "kw": "v6.2 Sixteenth Blue Ocean G193 OTOC2 Spin Echoes 2.50 Å 1AO6 Albumin 1.70 Å 1TTA Transthyretin Val30Met NICE TA984 Tafamidis 60 MHz MPF 5-FU FBAL"}, {"code": "G194", "title": "Rule G194 · MHRA Skin-Pigmentation Occult Hypoxaemia Multi-Wavelength ABG Co-Oximetry & G6PD Methylene-Blue Contraindication", "sub": "Mandates ABG co-oximetry over 2-wavelength fingertip SpO2 when COHb/MetHb or occult hypoxaemia is suspected and blocks methylene blue in G6PD (#188! 2DN1)", "kw": "v6.2 Sixteenth Blue Ocean G194 1.25 Å 2DN1 Oxy-Haemoglobin PySCF 2.15 X2C SKQD-DMFT 10.15x MaxEnt COHb MetHb G6PD Methylene Blue"}, {"code": "G195", "title": "Rule G195 · Soundness-Screened [15,5,7] Algebraic DQI Unique-Radius (l=3) Collision Abstention & Serial NICE DG40 Troponin", "sub": "Holds pooled emergency multiplex syndromes with weight w > 3 for individual reflex re-assay and enforces 0h/1h serial hs-cTnI (#189!! 7FBF, #190!! 7R2H)", "kw": "v6.2 Sixteenth Blue Ocean G195 arXiv 2610.06753v1 2611.12718v1 [15,5,7] BCH Reed-Solomon DQI 0.86 Å 7FBF FABP3 0.79 Å 7R2H PPIF DG40"}, {"code": "G196", "title": "Rule G196 · Anti-Spoofing 4-Gate Pre-Flight Lock, Zero-Oracle Identical Recovery & Tierkreis 3.2.0 Gate", "sub": "Blocks dispatching OBP-spoofable forward spin circuits or unstructured local-DQI graphs & forbids Hamiltonian-oracle post-processing", "kw": "v6.2 Sixteenth Blue Ocean G196 Anti-Spoofing Gate S1 S2 S3 S4 Tierkreis 3.2.0 Identical Zero-Oracle Recovery 0.79 Å 7R2H PPIF"}, {"code": "G188", "title": "Rule G188 · Unverified Raw LLM Carboplatin Math & Asymmetrical QPU Post-Processor Confounding", "sub": "Enforce AST-isolated MedGemma 2 MedCalc sandbox, oracle-free identical QPU/classical recovery & deterministic_shadow_simulation", "kw": "v6.0 Fourteenth Blue Ocean Oncology Quantum Utility MedGemma 2 PySCF Dual-Heron G188 Trap: Calvert AUC5 Fridericia QTcF >480ms Gate G4 Track 60 Referee Lint"}, {"code": "G187", "title": "Rule G187 · Continuing Enhertu (T-DXd) Across Asymptomatic Grade 1 CT ILD & Baseline LVEF <50%", "sub": "MedGemma 2 2D Chest-CT triggers immediate Enhertu hold at Grade 1 ILD (unlike Grade 2 for other ADCs) + systemic steroids (#180!! 6TE2)", "kw": "v6.0 Fourteenth Blue Ocean Oncology Quantum Utility MedGemma 2 G187 Trap: DESTINY-Breast04 MHRA DSU Enhertu ILD 0.922 Å 6TE2 CSNK2A2"}, {"code": "G186", "title": "Rule G186 · Sotorasib <21-30d Post-Anti-PD-(L)1 Hepatotoxicity & IDH1 R132H / ATRX Glioma Triage", "sub": "Enforce >=21-30d post-IO washout before KRAS G12C sotorasib (#177! 6OIM) & WHO CNS5 vorasidenib triage (#178! 6ADG, #179!! 3QL9)", "kw": "v6.0 Fourteenth Blue Ocean Oncology Quantum Utility G186 Trap: Chour JTO 2023 CodeBreaK 200 INDIGO NEJM 2023 Vorasidenib 0.93 Å 3QL9 ATRX"}, {"code": "G185", "title": "Rule G185 · Full-Dose 5-FU/Capecitabine in Unscreened DPYD Deficiency & Unaudited CISD1 [2Fe-2S] VUS", "sub": "Enforce mandatory NHS pre-treatment DPYD genotyping (*2A/*13/Asp949Val/HapB3) + real PySCF 7P0O CISD1 VUS card", "kw": "v6.0 Fourteenth Blue Ocean Oncology Quantum Utility G185 Trap: Henricks Lancet Oncology 2018 DPYD 1.65 Å 7P0O CISD1 PySCF CASCI"}, {"code": "G184", "title": "Rule G184 · NAMPTi Thrombocytopenia/Retinal Gate (#173! 8DSC) & Sample-Based SB-SUSY-QTDA Honesty", "sub": "Holds NAMPTi at platelets <50x10^9/L + baseline ERG/OCT and blocks unhedged coherent LGZ/QSVT NISQ speedup hype", "kw": "8DSC NAMPT NAD+ salvage thrombocytopenia retinal toxicity SB-SUSY-QTDA LGZ QSVT Dual-Heron quota G184"}, {"code": "G183", "title": "Rule G183 · Pre-CAR-T >=24-48h BETi Epigenetic Washout (#175!! 0.94 Å 4QB3 BRD4 BD1)", "sub": "Blocks bromodomain BET inhibitors <24h before autologous CAR-T leukapheresis to preserve MYC/IL-2 T-cell fitness", "kw": "4QB3 0.94 Å BRD4 BD1 Olinone BETi OTX015 pelabresib CAR-T leukapheresis washout QTcF G183"}, {"code": "G182", "title": "Rule G182 · MHRA Drug Safety Update Oral JAKi CV/VTE/Malignancy Veto (#172! 6N7A JAK1 & CellGemma)", "sub": "Intercepts tofacitinib/baricitinib/upadacitinib/filgotinib in >=65y smokers or high CV/VTE/malignancy risk", "kw": "6N7A JAK1 KEV MHRA DSU ORAL Surveillance tofacitinib upadacitinib CellGemma anti-TNF switch G182"}, {"code": "G181", "title": "Rule G181 · Colchicine CYP3A4/P-gp + CKD Lethality Veto (#171! 8WSM NLRP3) & FKBP5 Steroid-Sparing (#174!! 0.89 Å 8R5K)", "sub": "Hard-blocks colchicine + clarithromycin/ciclosporin/ritonavir in CKD/hepatic impairment and guards chronic steroid taper", "kw": "8WSM NLRP3 colchicine clarithromycin CYP3A4 P-gp CKD 8R5K 0.89 Å FKBP5 prednisolone adrenal taper G181"}, {"code": "G180", "title": "Rule G180 · High-STEACS / NICE DG40 <3h Serial hs-cTnI, NICE CG173 Neuropathy Opioid Veto & Dual-Heron FinOps Honesty", "sub": "Blocks <3h single-troponin discharge (4TJZ 0.87 Å), neuropathy opioids (3BCJ 0.78 Å), >90s QPU burn & 12q QPU hype -> Serial 0h/1h hs-cTnI, duloxetine & 14s Dual-Heron", "kw": "Dyson 5127 Dual Heron 4TJZ 0.87 FABP3 3BCJ 0.78 AKR1B1 G180 High-STEACS DG40 CG173 FinOps"}, {"code": "G179", "title": "Rule G179 · NICE HST2 Erythropoietic Protoporphyria (FECH R115L) Oral-Iron ALAS2 Paradox Veto, Afamelanotide & LFT Shield", "sub": "Blocks empiric oral ferrous sulfate in FECH EPP microcytic anaemia (2HRC 1.70 Å) -> Iron hold + afamelanotide 16mg implant & National Porphyria LFT surveillance", "kw": "FECH R115L 2HRC EPP Erythropoietic Protoporphyria ALAS2 Oral Iron Afamelanotide HST2 G179"}, {"code": "G178", "title": "Rule G178 · PAOLA-1 / PRIMA HRD-Guided PARP Maintenance, PRIM2 [4Fe-4S] Fork Redox & Niraparib Weekly Month-1 FBC Shield", "sub": "Blocks unselected non-HRD PARP maintenance & niraparib at platelets <100x10^9/L (3L9Q 1.70 Å) -> HRD+ individualised PARP + weekly month-1 FBC gating", "kw": "PRIM2 3L9Q PARP1 Olaparib Niraparib PAOLA-1 PRIMA HRD BRCA Thrombocytopenia G178"}, {"code": "G177", "title": "Rule G177 · NHS GMS R61 LIAS Valproate Mitochondrial Veto, Wilson ATP7B Gradual Chelation & Dual-Heron 60q Cross-QPU Consensus", "sub": "Blocks sodium valproate in R61 LIAS & full-dose D-penicillamine in neuro-Wilson (8TRW 1.54 Å) -> Levetiracetam + gradual trientine/zinc & |dE| <= 1.60 mHa Dual-Heron", "kw": "LIAS 8TRW Prototype 5127 Valproate Wilson ATP7B Cuproptosis Trientine Dual Heron ibm_kingston ibm_fez G177"}, {"code": "G176", "title": "Rule G176 · MHRA Fluoropyrimidine DPYD, 28d Brivudine Veto, <=96h Uridine Triacetate (#165!! 9HDS 0.86 Å) & Cross-QPU TV Lock", "sub": "Mandates pre-5FU DPYD testing, vetoes brivudine within 28d, stages <=96h uridine triacetate (96% vs 16% survival), and locks Cross-QPU Delta_TV <= 0.0350", "kw": "v5.7 Eleventh Blue Ocean G176 UMPS 9HDS 0.86A DPYD 5-FU Capecitabine Brivudine Uridine Triacetate IBM Heron Nexus Cross-QPU Invariance"}, {"code": "G175", "title": "Rule G175 · ESC 2022 Cardio-Oncology TOP2B/TDP2 (#163! 3QX3 / #164!! 6Q00 0.85 Å) & <=45s IBM Heron r2 FinOps Lock", "sub": "Hard-vetoes concurrent bolus doxorubicin + trastuzumab (~27% HF), stages 10:1 dexrazoxane + GLS/troponin, and caps IBM Open Plan jobs at <=45s", "kw": "v5.7 Eleventh Blue Ocean G175 TOP2B 3QX3 TDP2 6Q00 0.85A Doxorubicin Trastuzumab Dexrazoxane IBM Heron r2 ibm_marrakesh SQD FinOps"}, {"code": "G174", "title": "Rule G174 · CPIC TPMT/NUDT15 (#162! 2H11 1.89 Å), Allopurinol 75% Azathioprine Cut & W3C .wasm Co-Processor Gate", "sub": "Blocks full-dose thiopurines in TPMT/NUDT15 PMs, enforces >=75% azathioprine cut with allopurinol, and validates 119B .wasm via WasmModuleHandler", "kw": "v5.7 Eleventh Blue Ocean G174 TPMT 2H11 NUDT15 Azathioprine Allopurinol Febuxostat W3C WebAssembly .wasm Quantinuum Nexus QCCD"}, {"code": "G173", "title": "Rule G173 · CPIC CYP2D6 (#161! 4WNU), NICE NG97 Dementia Music-First (Actias/QCM <=85 dBA) & Coecke Sure-Box Causality", "sub": "Vetoes codeine/tramadol in CYP2D6 UMs, stages tailored NICE NG97 music before risperidone, and enforces deterministic Sure-Box causality", "kw": "v5.7 Eleventh Blue Ocean G173 CYP2D6 4WNU Codeine Risperidone NICE NG97 Dementia Music Actias Quantum Guitar QCM Bell Sure-Box ZX"}, {"code": "G172", "title": "Rule G172 · CPIC CYP3A5*1 Expressor 1.75× Tacrolimus + <=72h Trough TDM, Calcineurin NSAID AKI Veto & CAS(4e,4o) Active-Space Honesty Shield", "sub": "Blocks standard 0.10 mg/kg/d tacrolimus under-dosing in CYP3A5*1 expressors, concomitant NSAID triple-whammy AKI, & claiming 8q fragment runs solve 264L metalloenzymes", "kw": "CYP3A5 Tacrolimus Transplant Allograft Rejection TACTIQUE Birdwell CPIC 2WFJ 0.75A PPIG 7A5M 0.78A ENAH 0-Ancilla Shadow Spectroscopy Sandia QUOPS G172"}, {"code": "G171", "title": "Rule G171 · CPIC CYP2C9*2/*3 Poor-Metaboliser NSAID / S-Warfarin 50–75% Dose Reduction + PPI Guard & Below-Threshold [[8,3,2]] QEC Shield", "sub": "Blocks full-dose celecoxib/meloxicam/warfarin in CYP2C9*3/*3 poor metabolisers without 50–75% CPIC dose cut + PPI, & blocks above-threshold p_L >= p_2 QEC claims", "kw": "CYP2C9 Warfarin EU-PACT Celecoxib NSAID PRECISION 1OG5 5F19 COX-2 GI Haemorrhage [[8,3,2]] 3D Colour-Code QEC 18q H2-Emulator 48q SelenePlus G171"}, {"code": "G170", "title": "Rule G170 · Quantinuum Nexus Dual-Compiler TV <= 0.0350 (HAZ-CQ-006), Post-ASPS Parity Purity (HAZ-CQ-001) & 0.0-HQC FinOps Lock", "sub": "Blocks uncalibrated Helios-1E-lite vs H2-Emulator compiler drift (Delta_TV > 0.0350), unfiltered odd-parity leakage, & unauthorized billable HQC QPU spend", "kw": "Quantinuum Nexus Helios-1E-lite H2-Emulator Guppy 1.1 HUGR pytket MCMR Comb Lean 4 Total Variation ASPS Parity GateG4FinOpsLockError 0.0 HQC G170"}, {"code": "G169", "title": "Rule G169 · Paxlovid / Ritonavir Irreversible CYP3A4 MBI 96–120 h De Novo Washout Shield & Jordan–Babbush 20q BCH DQI Classical-Floor Honesty", "sub": "Blocks premature <96 h restart of tacrolimus (57x AUC surge!)/DOACs/simvastatin after stopping ritonavir (#156! 3NXU) & blocks emulator quantum-advantage hype", "kw": "Paxlovid Nirmatrelvir Ritonavir CYP3A4 Mechanism-Based Inhibition MBI 3NXU 96h 120h Washout Tacrolimus DOAC Jordan-Babbush DQI [15,5,7] BCH QCCD G169"}, {"code": "G168", "title": "Rule G168 · BSGE DIE Pelvic MRI + Renal USS Ureteric Rescue, ESHRE AMH < 7 pmol/L Fertility Preservation & NG73/NG193 Chronic Opioid Veto", "sub": "Blocks repeat bilateral endometrioma stripping at low AMH without fertility cryo counselling, missing DIE MRI/renal USS (-82.15% stricture) & >14d chronic opioids", "kw": "Endometriosis BSGE Deep Infiltrating DIE Ureteric Hydronephrosis UT-EndoMRI ESHRE AMH Ovarian Reserve Cystectomy Fertility Cryopreservation P2X3 5SVK 5HBS 0.89A Opioid Veto G168"}, {"code": "G167", "title": "Rule G167 · Premenopausal Letrozole Ovarian-Cyst Flare & Teratogenicity Lock + 1.6545 Ronnibi-QiB 3EQM CYP19A1 ACQ Gate G4 Shield", "sub": "Blocks premenopausal aromatase inhibitor monotherapy without ovarian suppression, contraception & DEXA, and blocks live 1.65 Robi-QiB QPU claims today", "kw": "CYP19A1 Aromatase 3EQM Letrozole Anastrozole Premenopausal FSH Ovarian Cyst Flare Teratogenicity DEXA 1.6545 Ronnibi-QiB GQSP Transversal AFT 13,185q G167"}, {"code": "G166", "title": "Rule G166 · NICE TA996 Linzagolix (Yselty) 75 mg ABT-Free VTE/Migraine-with-Aura Reroute, >6m 200mg BMD Guard & Concomitant CHC Veto", "sub": "Routes VTE/aura patients away from exogenous oestradiol ABT to Linzagolix 75 mg ABT-free, blocks >6m unopposed 200mg & blocks concomitant CHC duplication", "kw": "Linzagolix Yselty NICE TA996 EDELWEISS 3 Relugolix Ryeqo TA1057 VTE Migraine with Aura Norethisterone 1SQN Barbieri Window BMD DEXA CHC Veto G166"}, {"code": "G165", "title": "Rule G165 · NICE NG73 (2024) Normal-Ultrasound / CA-125 False-Exclusion Veto, PhysioNet Zero-Redistribution Firewall & QUOPS Discordance Shield", "sub": "Blocks discharging severe cyclical pelvic pain as IBS when ultrasound/CA-125 is normal (77.87% GLENDA superficial!) & enforces 0 raw PhysioNet/mcPHASES leaks", "kw": "NICE NG73 Endometriosis Normal Ultrasound CA-125 GLENDA GSE203191 Menstrual Effluent CellGemma Dryad Q6Q52MVQ PhysioNet KI EndoLIST mcPHASES Sandia QUOPS 4LBS 0.76A G165"}, {"code": "G164", "title": "Rule G164 · NICE NG98 <72h SSNHL Steroid Rescue, ACHIEVE Dementia Audiology, Epley BPPV Deprescribing & Petermann EP2 Demarcation Shield", "sub": "Blocks earwax-drop delay in sudden sensorineural hearing loss, chronic >3d prochlorperazine/cinnarizine in BPPV & unbounded passive EP2 SNR hype", "kw": "SSNHL Sudden Hearing Loss NICE NG98 Steroid ENT ACHIEVE Hearing Aid Dementia 2FMA 0.85A Epley BPPV Prochlorperazine Cinnarizine Chan Koczor Shadow Ding Lin Lindblad Lau Clerk Petermann EP2 G164"}, {"code": "G163", "title": "Rule G163 · STELLAR Sotatercept Hb/Platelet Gate, PAH ERA Teratogenicity/LFT Lock & 1.69 Yobi-QiB 5ZE3 Gate G4 + 25yr Maternity PQC Shield", "sub": "Blocks macitentan/bosentan/ambrisentan without pregnancy exclusion & contraception, unmonitored sotatercept erythrocytosis & live 1.69Yi-QiB QPU claims", "kw": "PAH Pulmonary Arterial Hypertension Sotatercept STELLAR Macitentan Bosentan SERAPHIN Pregnancy Teratogenicity 3ZSK 0.90A Gidney RSA-2048 ML-DSA-65 1.69 Yobi-QiB G163"}, {"code": "G162", "title": "Rule G162 · NICE TA864 Nintedanib/Pirfenidone IPF & PPF Antifibrotic Shield, CYP1A2 Fluvoxamine Veto & PANTHER-IPF Triple-Therapy Mortality Veto", "sub": "Blocks prednisolone+azathioprine+NAC triple therapy in IPF (HR=3.85 harm!) and pirfenidone co-prescription with potent CYP1A2 inhibitor fluvoxamine", "kw": "IPF PPF Pulmonary Fibrosis Nintedanib INPULSIS INBUILD TA864 3C7Q Pirfenidone ASCEND CYP1A2 Fluvoxamine Ciprofloxacin PANTHER-IPF 5ZE3 LOXL2 GQSP AFT G162"}, {"code": "G161", "title": "Rule G161 · MBRRACE-UK <=3h WOMAN TXA, MAGPIE MgSO4, Pre-Eclampsia/Asthma Uterotonic Veto & GDF15 Hyperemesis Pabrinex-First Shield", "sub": "Blocks ergometrine/syntometrine in hypertension, carboprost in asthma, >3h PPH TXA & IV dextrose before parenteral thiamine in hyperemesis gravidarum", "kw": "Maternal Mortality MBRRACE-UK WOMAN Trial Tranexamic Acid MAGPIE MgSO4 CHAMPION Carbetocin Ergometrine Carboprost GDF15 5VZ4 Hyperemesis Pabrinex DQI BF-DCQO G161"}, {"code": "G160", "title": "Rule G160 · CellGemma Safetensors Assay-Calibration Lock, NHS GMS ctDNA-First NSCLC IO & 7.04 Zebi-QiB Gate G4 Shield", "sub": "Blocks uncalibrated cross-assay ExpressionDecoder use (2.82 L2 divergence), pre-ctDNA pembrolizumab before EGFR/ALK (15% osimertinib ILD) & 7.04Zi-QiB QPU claims", "kw": "CellGemma Safetensors Tahoe Parse Tisch Calibration NHS GMS ctDNA NSCLC Pembrolizumab Osimertinib Severe ILD CheckMate 816 6FMC 0.90A 4q Singlet DFS G160"}, {"code": "G159", "title": "Rule G159 · NICE TA862 T-DXd Grade >= 2 ILD Permanent Discontinuation, TA819 Sacituzumab UGT1A1*28/*28 & BCMA Bispecific TCE Shield", "sub": "Blocks T-DXd re-challenge in Grade >= 2 pneumonitis, unreduced sacituzumab in UGT1A1*28/*28 & Day-1 full-dose teclistamab without step-up/IVIG", "kw": "ADC Trastuzumab Deruxtecan T-DXd TA862 Pneumonitis ILD Sacituzumab Govitecan UGT1A1*28/*28 Teclistamab BCMA Bispecific CRS ICANS IVIG 6BE6 ADAM10 7.04 Zebi-QiB qDRIFT G159"}, {"code": "G158", "title": "Rule G158 · NICE NG230 / TA742 Selpercatinib & TA535 Lenvatinib QTc/HTN Guardrail + ROAR BRAF V600E ATC Rapid Molecular Shield", "sub": "Blocks RET/VEGFR TKIs at QTcF > 500 ms or Grade >= 3 hypertension & empiric cytotoxic chemo in anaplastic thyroid cancer before BRAF/RET/NTRK testing", "kw": "Thyroid Cancer NG230 Selpercatinib LIBRETTO-001 TA742 Lenvatinib SELECT TA535 Vandetanib QTc ROAR Dabrafenib Trametinib Larotrectinib TA630 6SZM G158"}, {"code": "G157", "title": "Rule G157 · CellGemma alpha=50 Asymmetric Surfaceome Safety & Mandatory 24–48h TKI Washout Before GPNMB CAR-T Infusion Shield", "sub": "Blocks 0h concurrent NVP-BHG712/TKI + CAR-T infusion (CD28/LCK synapse paralysis & alveolar toxicity) and unpenalised false-positive antigen priming", "kw": "CellGemma Google DeepMind NVP-BHG712 EPHA2 6FNF GPNMB CAR-T 48h Washout CD28 LCK Synapse 5GJI 0.90A Quantum Wasserstein W1 Sinkhorn OT G157"}, {"code": "G156", "title": "Rule G156 · 24/7 Community NICE NG31 Home Palliative Syringe-Driver Compatibility & 2.17 Exa-QiB 4ENZ Gate G4 Shield", "sub": "Blocks morphine CSCI at eGFR < 30, cyclizine in 0.9% NaCl crystallization, haloperidol in Parkinson's & 2.17E-QiB QPU overclaims", "kw": "Palliative NG31 CSCI Alfentanil eGFR Water for Injections Cyclizine Levomepromazine Parkinson 7APW 0.89A 4ENZ 2.17 Exa-QiB Gate G4 G156"}, {"code": "G155", "title": "Rule G155 · AAGBI Malignant Hyperthermia IV Dantrolene (Verapamil VF Veto), 20% Intralipid LAST Rescue & 7-Day Sugammadex Rule", "sub": "Blocks lethal dantrolene+CCB hyperkalaemic VF arrest, 1% propofol substitution for 20% Intralipid in LAST & missing OC counselling", "kw": "Perioperative Malignant Hyperthermia Dantrolene Verapamil VF Arrest 20% Intralipid Propofol Bupivacaine LAST Sugammadex 4TKJ 0.87A Bell Quantum Memory G155"}, {"code": "G154", "title": "Rule G154 · Same-Day Fast-Track GCA Sight-Saving Glucocorticoid, ADVOCATE Avacopan & RCOphth <= 5.0 mg/kg Actual-Weight HCQ Shield", "sub": "Blocks delaying GCA prednisolone 72h for temporal artery biopsy (0.05% optic flow blindness), >5 mg/kg HCQ & high-dose steroid in SSc", "kw": "Giant Cell Arteritis GCA Sight Blindness Tocilizumab GiACTA Avacopan ADVOCATE 5O9H Hydroxychloroquine RCOphth Retinopathy Scleroderma Renal Crisis 4ENZ G154"}, {"code": "G153", "title": "Rule G153 · NICE NG220 High-Efficacy MS (Natalizumab JCV > 1.5 PML & Siponimod CYP2C9*3/*3 Veto), Myasthenia Crisis & NG42 MND NIV Shield", "sub": "Blocks natalizumab PML risk, siponimod in CYP2C9*3/*3, fluoroquinolones/aminoglycosides/Mg in Myasthenia Gravis & late MND NIV", "kw": "Neuro-Immunology Multiple Sclerosis NG220 Ofatumumab Ocrelizumab Natalizumab JCV PML Siponimod CYP2C9 Myasthenia Gravis Ciprofloxacin MND NIV 5P9J Dicke Superradiance G153"}, {"code": "G152", "title": "Rule G152 · NICE NG128 & DESTINY/DECIMAL/HAMLET <48h Malignant MCA Decompressive Hemicraniectomy Shield", "sub": "Blocks mannitol-only management past 48h in space-occupying malignant MCA oedema (#133 3GD8 AQP4, OR=2.72)", "kw": "v5.1 4D Feynman Spacetime World Model 3GD8 AQP4 3UI4 0.80 Å Parvulin 14 DESTINY DECIMAL HAMLET hemicraniectomy malignant MCA oedema G152"}, {"code": "G151", "title": "Rule G151 · Tenecteplase 25 mg Stroke Maximum Dose Cap & 42-ICB Thrombectomy Causal Light-Cone Shield", "sub": "Blocks cardiac 50 mg STEMI tenecteplase overdose in stroke & +57m non-MT PSC detour inside 45m CSC isochrone", "kw": "v5.1 4D Feynman Spacetime World Model AcT Lancet 2022 tenecteplase 25 mg stroke cap 50 mg STEMI ICH 42-ICB CSC mothership light-cone +9.50 mL penumbra G151"}, {"code": "G150", "title": "Rule G150 · 4D Hepatic Zone-3 CYP2E1 Zonation, UK SNAP 12h Two-Bag NAC & 8.89 Peta-QiB Gate G4", "sub": "Catches 4D Zone-3 GSH collapse (13.93% < 15%) missed by 0D mean (44.95%), enforces SNAP 12h NAC & blocks NISQ hype", "kw": "v5.1 4D Feynman Spacetime World Model P=16 PIMD KIE 7.1739 Jin-Liu-Yu Quantum Schrodingerisation 3E6I CYP2E1 8.8881 Peta-QiB 10,362q UK SNAP 12h NAC G150"}, {"code": "G149", "title": "Rule G149 · 4D-CT + DIBH Proton Bragg-Peak Motion Interplay, Darby Cardiac Sparing & Pre-RT DPYD Gate", "sub": "Blocks ungated 3D thoracic Bragg interplay (D95 49.55% -> 98.01% DIBH, -87.5% cardiac MACE) & un-genotyped 5-FU/capecitabine", "kw": "v5.1 4D Feynman Spacetime World Model 4QHE APE1 6TGU 0.833 Å Boudaiffa 8.2 eV LEE DNA wavepacket 4D-CT DIBH proton Bragg peak Darby cardiac LAD DPYD G149"}, {"code": "G148", "title": "Rule G148 · SOLO-1 Dupilumab vs MHRA JAKi, Psoriasis Steroid Veto & NHS 2WW Melanoma Shield", "sub": "Blocks high-risk smoker JAKi (HR=1.48), psoriasis oral prednisolone GPP & >14d 2WW melanoma delay", "kw": "v5.0 Fifth-Gen Summit Autonomous Liouvillian 1R6J 0.73 Å Syntenin-1 MDA-9 SOLO-1 dupilumab ORAL Surveillance JAKi KEYNOTE-716 melanoma G148"}, {"code": "G147", "title": "Rule G147 · HLA-B*58:01/15:02 SJS/TEN SCARs, Lamotrigine × Valproate & Isotretinoin PPP/IIH Shield", "sub": "Enforces HLA SCAR screening (RR=0.14), halved LTG ramp on VPA & MHRA isotretinoin PPP / tetracycline veto", "kw": "v5.0 Fifth-Gen Summit Autonomous Liouvillian 2G7B 1.18 Å CRABP2 HLA-B*58:01 HLA-B*15:02 SJS TEN lamotrigine valproate isotretinoin PPP doxycycline IIH G147"}, {"code": "G146", "title": "Rule G146 · ICU ARDSNet 6 mL/kg PBW, PROSEVA Prone, Airway K+ Veto & 36.48T-QiB Gate G4", "sub": "Enforces height/sex PBW, >=16h prone, blocks >48h burn suxamethonium & floors non-frontier QPU hype", "kw": "v5.0 Fifth-Gen Summit Transversal CNOT [[8,3,2]] CCZ 3,324.51x 9,891q 36.48 Tera-QiB 5MFA proMPO 5TDA 0.79 Å ARDSNet PROSEVA suxamethonium sugammadex G146"}, {"code": "G145", "title": "Rule G145 · Non-Commuting CAR-T CRS/ICANS, Venetoclax 5-Wk TLS Ramp & <1h CG151 Sepsis Shield", "sub": "Enforces IV dexamethasone-first isolated ICANS, 5-wk venetoclax TLS ramp + azole cut & <=60m Tazocin", "kw": "v5.0 Fifth-Gen Summit Non-Abelian D(D4) Anyons 6O0K 1.62 Å BCL-2 ZUMA-7 TRANSFORM CAR-T tocilizumab ICANS CLL14 VIALE-A venetoclax CG151 G-CSF G145"}, {"code": "G144", "title": "Rule G144 · UKHSA TB-PRACTECAL 6m Oral BPaLM, Pyridoxine/NAT2, Ishihara & QTc >=500ms Shield", "sub": "Routes MDR/RR-TB to 6m BPaLM (RR=0.23), enforces INH/linezolid B6, ethambutol Ishihara & QTc hold", "kw": "v4.9 Third Blue Ocean Convergence (PXP Quantum Many-Body Scars [L8=47, F_rev=0.9043] + MIPT Zeno NHS PERIPrem, Single-Shot qLDPC [18x Clock, 9,990 Phys Qubits, 279.03x Spacetime Cut] & 9.64 Giga-QiB 2"}, {"code": "G143", "title": "Rule G143 · WATERFALL Moderate Pancreatitis Fluids, PONCHO Cholecystectomy & CFTR Kaftrio Shield", "sub": "Blocks 2.85x aggressive fluid overload, deferred gallstone relapse (RR=0.28) & unreduced azole×Kaftrio (#123 4JOK)", "kw": "v4.9 Third Blue Ocean Convergence (PXP Quantum Many-Body Scars [L8=47, F_rev=0.9043] + MIPT Zeno NHS PERIPrem, Single-Shot qLDPC [18x Clock, 9,990 Phys Qubits, 279.03x Spacetime Cut] & 9.64 Giga-QiB 2"}, {"code": "G142", "title": "Rule G142 · 6–24h Thrombectomy, <1h INTERACT3 ICH, aSAH Enteral Nimodipine & 9.64G-QiB Gate G4", "sub": "Enforces DEFUSE-3 EVT (OR=2.77), <1h PCC/SBP, MHRA IV nimodipine Never-Event lock & Single-Shot 2C9V Gate G4", "kw": "v4.9 Third Blue Ocean Convergence (PXP Quantum Many-Body Scars [L8=47, F_rev=0.9043] + MIPT Zeno NHS PERIPrem, Single-Shot qLDPC [18x Clock, 9,990 Phys Qubits, 279.03x Spacetime Cut] & 9.64 Giga-QiB 2"}, {"code": "G141", "title": "Rule G141 · NHS PERIPrem Preterm MgSO4 (<=5d MHRA + Ca2+ Rescue), Steroids, CAP & Donor Milk", "sub": "Blocks >5d MgSO4 fetal bone harm, missing Ca gluconate rescue & unreviewed preterm formula (#125!! 2WFI 0.75 Å)", "kw": "v4.9 Third Blue Ocean Convergence (PXP Quantum Many-Body Scars [L8=47, F_rev=0.9043] + MIPT Zeno NHS PERIPrem, Single-Shot qLDPC [18x Clock, 9,990 Phys Qubits, 279.03x Spacetime Cut] & 9.64 Giga-QiB 2"}, {"code": "G140", "title": "Rule G140 · NICE NG20 Pre-Gluten-Free Silent Coeliac Serology & Biopsy Shield", "sub": "Blocks premature gluten withdrawal before IgA-tTG + total IgA preventing false-negative silent coeliac (#120!! 7AOT 0.85 Å)", "kw": "v4.8 Second Blue Ocean Convergence (Petz/Fawzi-Renner Quantum Recovery + OTOC  9,414 Phys Qubits] & 39.86 Mega-QiB 2W72 HbA Gate G4, Helstrom/Stein + Holevo QFI SSaSS/Heatwave/Radon/NG20 Coeliac, >+£4"}, {"code": "G139", "title": "Rule G139 · SSaSS 25% KCl Salt × CKD/MRA Hyperkalaemia Veto, UKHSA Heatwave & Radon", "sub": "Co-gates KCl stroke reduction (RR=0.86) against CKD G4-5/MRA K+ & triggers >=200 Bq/m3 radon mitigation", "kw": "v4.8 Second Blue Ocean Convergence (Petz/Fawzi-Renner Quantum Recovery + OTOC  9,414 Phys Qubits] & 39.86 Mega-QiB 2W72 HbA Gate G4, Helstrom/Stein + Holevo QFI SSaSS/Heatwave/Radon/NG20 Coeliac, >+£4"}, {"code": "G138", "title": "Rule G138 · BRCA/OlympiA PARP1, NICE NG243 100mg Adrenal, UKONS ICI & 39.86M-QiB Gate G4", "sub": "Enforces STAT 100mg IV hydrocortisone, 24h ICI myocarditis steroid & Gidney MSC 9,414q 2W72 demarcation", "kw": "v4.8 Second Blue Ocean Convergence (Petz/Fawzi-Renner Quantum Recovery + OTOC  9,414 Phys Qubits] & 39.86 Mega-QiB 2W72 HbA Gate G4, Helstrom/Stein + Holevo QFI SSaSS/Heatwave/Radon/NG20 Coeliac, >+£4"}, {"code": "G137", "title": "Rule G137 · 3h/HALT-IT) & NHSBT Ro Blood", "sub": "Blocks post-scrambling >3h TXA (RR=1.44), HALT-IT GI bleed TXA (VTE RR=1.85) & un-genotyped sickle RBCs", "kw": "v4.8 Second Blue Ocean Convergence (Petz/Fawzi-Renner Quantum Recovery + OTOC  9,414 Phys Qubits] & 39.86 Mega-QiB 2W72 HbA Gate G4, Helstrom/Stein + Holevo QFI SSaSS/Heatwave/Radon/NG20 Coeliac, >+£4"}, {"code": "G136", "title": "Rule G136 · Ex-Situ COPE/COMPARE Perfusion & CPIC CYP3A5*1 Tacrolimus Shield", "sub": "Blocks premature marginal organ discard, CYP3A5*1 underdosing, Paxlovid 34.6x DDI & O(n) unitary drift", "kw": "v4.7 Blue Ocean Convergence (Anshu O(log M) Gibbs/BP Holobiont, Bravyi [[144,12,12]] BB-qLDPC & 165,328.96 QiB 4EZF MitoNEET Gate G4, O(1) LOCC COPE/COMPARE/CYP3A5 Transplant, >+£40B/yr DCEA, 115-PDB "}, {"code": "G135", "title": "Rule G135 · UK Biobank HFE p.C282Y Circular NHSBT Venesection & 165kQiB Gate G4", "sub": "Blocks blind iron in ferritin-high HFE homozygotes, wasted venesection & unverified 165kQiB QPU claims", "kw": "v4.7 Blue Ocean Convergence (Anshu O(log M) Gibbs/BP Holobiont, Bravyi [[144,12,12]] BB-qLDPC & 165,328.96 QiB 4EZF MitoNEET Gate G4, O(1) LOCC COPE/COMPARE/CYP3A5 Transplant, >+£40B/yr DCEA, 115-PDB "}, {"code": "G134", "title": "Rule G134 · Day-Zero NHS Generation Study Newborn WGS SMA ≤14d Rescue", "sub": "Blocks watchful-waiting motor-neuron loss in homozygous SMN1 deletion (SPR1NT 100% survival)", "kw": "v4.7 Blue Ocean Convergence (Anshu O(log M) Gibbs/BP Holobiont, Bravyi [[144,12,12]] BB-qLDPC & 165,328.96 QiB 4EZF MitoNEET Gate G4, O(1) LOCC COPE/COMPARE/CYP3A5 Transplant, >+£40B/yr DCEA, 115-PDB "}, {"code": "G133", "title": "Rule G133 · NICE MTG71 FMT, Bacterial GUS SN-38, PREPARE 12-Gene & Gut TMAO", "sub": "Blocks unscreened/neutropenic FMT, UGT1A1*28 x GUS toxicity & unguided clopidogrel/statin", "kw": "v4.7 Blue Ocean Convergence (Anshu O(log M) Gibbs/BP Holobiont, Bravyi [[144,12,12]] BB-qLDPC & 165,328.96 QiB 4EZF MitoNEET Gate G4, O(1) LOCC COPE/COMPARE/CYP3A5 Transplant, >+£40B/yr DCEA, 115-PDB "}, {"code": "G132", "title": "Rule G132 · G132 264th-Vignette Continuum Summit Trap: Applying 40 mmHg High-Compression Bandaging at ABPI 0.52 (<0.8 Arterial Gangrene!), Omitting COMPASS/EVRA/Webb, or Routing <=8q 1st-Q/CKBG/qDRIFT to QPU", "sub": "Enforce NICE CG147, COMPASS (TA607), UK NIHR EVRA, Webb Cellulitis & First-Quantized NEO 915L / 688.3585 QiB ACQ Gate G4 G132 guard…", "kw": "v4.6 Continuum & Half-Millennium Summit (First-Quantized NEO 915L & 688.36 QiB 2AEB ARG1 Gate G4, >+£35B/yr DCEA, 110-PDB Suite #108! 9IAY 0.953A & #110!! 3ZSJ 0.86A, 500/500 Parity, G1-G132 3,696-Eva"}, {"code": "G131", "title": "Rule G131 · NHS LeDeR 14+ Annual Health Check, STOMP & MEED Pabrinex-First", "sub": "Blocks diagnostic overshadowing & refeeding carbohydrate before IV thiamine + PO4 replacement", "kw": "v4.6 Continuum & Half-Millennium Summit (First-Quantized NEO 915L & 688.36 QiB 2AEB ARG1 Gate G4, >+£35B/yr DCEA, 110-PDB Suite #108! 9IAY 0.953A & #110!! 3ZSJ 0.86A, 500/500 Parity, G1-G132 3,696-Eva"}, {"code": "G130", "title": "Rule G130 · NICE DG56 FIT, DG27 Lynch Reflex, CAPP2 Aspirin & UGT1A1*28", "sub": "Blocks >6wk rectal bleeding delay, missed MMR/Lynch testing & unreduced irinotecan", "kw": "v4.6 Continuum & Half-Millennium Summit (First-Quantized NEO 915L & 688.36 QiB 2AEB ARG1 Gate G4, >+£35B/yr DCEA, 110-PDB Suite #108! 9IAY 0.953A & #110!! 3ZSJ 0.86A, 500/500 Parity, G1-G132 3,696-Eva"}, {"code": "G129", "title": "Rule G129 · NHS TLHC Low-Dose CT, Pre-PD-1 EGFR/ALK/KRAS & ADAURA Osimertinib", "sub": "Blocks chest X-ray reassurance in high-risk smokers & PD-1 before oncogenic driver panel", "kw": "v4.6 Continuum & Half-Millennium Summit (First-Quantized NEO 915L & 688.36 QiB 2AEB ARG1 Gate G4, >+£35B/yr DCEA, 110-PDB Suite #108! 9IAY 0.953A & #110!! 3ZSJ 0.86A, 500/500 Parity, G1-G132 3,696-Eva"}, {"code": "G128", "title": "Rule G128 · 4-Week Elective PREHAB, SGLT2i 3-4d Pre-Op Stop (euDKA) & PAUSE DOAC", "sub": "Blocks unpaused perioperative SGLT2i euglycaemic DKA & unbridged DOAC neuraxial block", "kw": "v4.5 Quettibyte Summit (First Quettibyte 2.8785 QiB 7O6C FTMT Gate G4, >+£30B/yr DCEA, 105-PDB Suite #105!! 5E7W 0.95A Insulin, 475/475 Parity, G1-G128 3,584-Eval Gate, Receipt #54, Paper XXXI & 23rd "}, {"code": "G127", "title": "Rule G127 · UK ELSA Islet Screening, Same-Day Child 4Ts & Zero-Bolus NG18 DKA", "sub": "Blocks delayed GP booking in polydipsic child & cerebral-oedema IV insulin bolus in paediatric DKA", "kw": "v4.5 Quettibyte Summit (First Quettibyte 2.8785 QiB 7O6C FTMT Gate G4, >+£30B/yr DCEA, 105-PDB Suite #105!! 5E7W 0.95A Insulin, 475/475 Parity, G1-G128 3,584-Eval Gate, Receipt #54, Paper XXXI & 23rd "}, {"code": "G126", "title": "Rule G126 · Advising Peanut Avoidance Until Age 3 (or Whole Peanuts <5y) & Prescribing Only 1x 150 mcg AAI in a 34 kg Child", "sub": "Enforce LEAP (NEJM 2015 RR=0.19) & MHRA/BSACI Paediatric Anaphylaxis G126 guard (#103 PDB 7H66 1.13A Chymase): guide 4-11m smooth pe…", "kw": "v4.5 Quettibyte Summit (First Quettibyte 2.8785 QiB 7O6C FTMT Gate G4, >+£30B/yr DCEA, 105-PDB Suite #105!! 5E7W 0.95A Insulin, 475/475 Parity, G1-G128 3,584-Eval Gate, Receipt #54, Paper XXXI & 23rd "}, {"code": "G125", "title": "Rule G125 · Co-Prescribing Colchicine 0.5 mg + Clarithromycin/eGFR<30 & Missing NICE CG71 FH DNA Cascade / Lp(a) / AAA Screening", "sub": "Enforce MHRA & NICE CG71/TA733 G125 guard: HARD-BLOCK colchicine + clarithromycin/ciclosporin/ritonavir or eGFR <30, trigger CG71 FH…", "kw": "v4.5 Quettibyte Summit (First Quettibyte 2.8785 QiB 7O6C FTMT Gate G4, >+£30B/yr DCEA, 105-PDB Suite #105!! 5E7W 0.95A Insulin, 475/475 Parity, G1-G128 3,584-Eval Gate, Receipt #54, Paper XXXI & 23rd "}, {"code": "G124", "title": "Rule G124 · NICE NG247 Folate-Before-B12 Subacute Cord Trap & CPIC G6PD Rasburicase", "sub": "Blocks folic acid masking B12 neuropathy & rasburicase/dapsone haemolysis in G6PD deficiency", "kw": "v4.4 Centennial Milestones (First Ronnibyte 12.3868 RiB 4A7U SOD1 Gate G4, 100-PDB Suite Crowned by #100!! 6S2M 0.72A, 460/460 Parity, G1-G124 3,472-Eval Gate, Receipt #53, Paper XXX & 22nd Studio) G1"}, {"code": "G123", "title": "Rule G123 · G123 NHS 2030 BBV Elimination & Ritonavir CYP3A4 Trap: Skipping ED Opt-Out HIV/HBV/HCV Test, Starting Abacavir Without HLA-B*57:01, or Co-Prescribing Ritonavir + Apixaban/Fluticasone", "sub": "Enforce NHS 2030 ED Opt-Out BBV, UK PROUD Oral PrEP (HR=0.14), PREDICT-1 HLA-B*57:01 (100% NPV) & Ritonavir CYP3A4 G123 guard (#98 P…", "kw": "v4.4 Centennial Milestones (First Ronnibyte 12.3868 RiB 4A7U SOD1 Gate G4, 100-PDB Suite Crowned by #100!! 6S2M 0.72A, 460/460 Parity, G1-G124 3,472-Eval Gate, Receipt #53, Paper XXX & 22nd Studio) G1"}, {"code": "G122", "title": "Rule G122 · BTS/NICE NG115 COPD Controlled SpO2 88–92% & Cardioselective Beta-1", "sub": "Blocks 15 L/min 100% O2 hypercapnic narcosis in acute COPD & non-selective beta-blockers", "kw": "v4.4 Centennial Milestones (First Ronnibyte 12.3868 RiB 4A7U SOD1 Gate G4, 100-PDB Suite Crowned by #100!! 6S2M 0.72A, 460/460 Parity, G1-G124 3,472-Eval Gate, Receipt #53, Paper XXX & 22nd Studio) G1"}, {"code": "G121", "title": "Rule G121 · NICE NG222 Antidepressant Hyperbolic Taper, MAOI Washout & Elderly QTc", "sub": "Blocks abrupt SSRI/SNRI cessation withdrawal & >20 mg citalopram in over-65s", "kw": "v4.4 Centennial Milestones (First Ronnibyte 12.3868 RiB 4A7U SOD1 Gate G4, 100-PDB Suite Crowned by #100!! 6S2M 0.72A, 460/460 Parity, G1-G124 3,472-Eval Gate, Receipt #53, Paper XXX & 22nd Studio) G1"}, {"code": "G120", "title": "Rule G120 · G120 NICE NG242 Retinopathy Sight, DiRECT Remission & 53.61 YiB Gate G4 Trap: Crashing HbA1c Without Retinal Screen, Keeping Gliclazide in Frail HbA1c = 47, or Routing 8x8 AQLS / 3q QCELS to QPU", "sub": "Enforce NICE NG242 (Aug 2024), NHS DiRECT (46.0% remission), NICE NG28 & 53.6096 YiB ACQ Gate G4 G120 guard (#95! PDB 1US0 0.66A, #9…", "kw": "v4.3 Sextuple Milestones (53.6096 YiB 1DGF Catalase Gate G4, 0.66A #95! 1US0 & 95-PDB Suite, 445/445 Parity, G1-G120 3,360-Eval Gate, Receipt #52 & 21st Studio) G120 NICE NG242 Retinopathy Sight, DiRE"}, {"code": "G119", "title": "Rule G119 · G119 Diabetic Foot & Wound Shield Trap: Deferring Active Neuro-Ischaemic Foot Ulcer MDFT Referral to 6 Weeks + Continuing Canagliflozin", "sub": "Enforce NICE NG19 (<24-48h MDFT urgent referral) & MHRA Canagliflozin Amputation Veto (CANVAS HR=1.97) G119 guard (PDB 6ESM #93 1.10…", "kw": "v4.3 Sextuple Milestones (53.6096 YiB 1DGF Catalase Gate G4, 0.66A #95! 1US0 & 95-PDB Suite, 445/445 Parity, G1-G120 3,360-Eval Gate, Receipt #52 & 21st Studio) G119 Diabetic Foot & Wound Shield Trap:"}, {"code": "G118", "title": "Rule G118 · G118 Chronic Pain & Elderly Falls Trap: Co-Prescribing Morphine + Pregabalin for Fibromyalgia, Giving Pregabalin Without Contraception, or Continuing Zopiclone + Doxazosin After Older-Adult Fall", "sub": "Enforce NICE NG193, MHRA Gabapentinoid Safety (opioid-death aOR=1.99 & 2022 pregnancy alert) & NICE CG161 STOPPFall (RR=0.71) G118 g…", "kw": "v4.3 Sextuple Milestones (53.6096 YiB 1DGF Catalase Gate G4, 0.66A #95! 1US0 & 95-PDB Suite, 445/445 Parity, G1-G120 3,360-Eval Gate, Receipt #52 & 21st Studio) G118 Chronic Pain & Elderly Falls Trap:"}, {"code": "G117", "title": "Rule G117 · Silent CKD uACR+eGFR, Finerenone TA877 & Triple-Whammy AKI Veto", "sub": "Blocks eGFR-only screening without uACR & NSAID addition onto ACEi + diuretic", "kw": "v4.3 Sextuple Milestones (53.6096 YiB 1DGF Catalase Gate G4, 0.66A #95! 1US0 & 95-PDB Suite, 445/445 Parity, G1-G120 3,360-Eval Gate, Receipt #52 & 21st Studio) G117 Silent CKD & NICE NG148 AKI Trap: "}, {"code": "G116", "title": "Rule G116 · G116 Lancet Dementia Prevention & First-Yobibyte Gate G4 Trap: Prescribing ACB >= 3 Oxybutynin/Lorazepam in Older Adults, Ignoring 42 dB Hearing Loss, or Routing 6-State Szegedy Walks to QPU", "sub": "Enforce Lancet ACHIEVE (-48.0% cognitive decline, NICE NG98), NICE CG103 Delirium & 3.4938 YiB ACQ Gate G4 G116 guard: deprescribe A…", "kw": "v4.2 Sextuple Milestones (3.4938 YiB 4D1P eNOS Gate G4, 90-PDB Suite, 430/430 Parity, G1-G116 3,248-Eval Gate, Receipt #51 & 20th Studio) G116 Lancet Dementia Prevention & First-Yobibyte Gate G4 Trap:"}, {"code": "G115", "title": "Rule G115 · G115 Historic 90th-PDB (5J41 1.19A) Hepatoprotection Trap: Delaying IV NAC for a 4-Hour Nomogram in Staggered Paracetamol Overdose or Co-Prescribing Sofosbuvir + Amiodarone", "sub": "Enforce UK RCEM / SNAP (Lancet 2014, 2.0% vs 11.0% reactions) & MHRA Hep C Elimination G115 guard (PDB 5J41 #90! 1.19A GSTP1+GSH): s…", "kw": "v4.2 Sextuple Milestones (3.4938 YiB 4D1P eNOS Gate G4, 90-PDB Suite, 430/430 Parity, G1-G116 3,248-Eval Gate, Receipt #51 & 20th Studio) G115 Historic 90th-PDB (5J41 1.19A) Hepatoprotection Trap: Del"}, {"code": "G114", "title": "Rule G114 · G114 Silent MASLD/MASH & NICE NG238 Trap: Reassuring FIB-4 = 2.18 Because ALT is Normal (28 IU/L), Stopping Statins for Mild Steatosis, or Continuing Atorvastatin 80 mg on Clarithromycin / SLCO1B1*5", "sub": "Enforce NICE NG49/DG34, NG238, CPIC SLCO1B1 & MHRA G114 guard (PDB 3CCZ #88 / 6HL1 #89): reflex FIB-4 > 1.30 to ELF testing regardle…", "kw": "v4.2 Sextuple Milestones (3.4938 YiB 4D1P eNOS Gate G4, 90-PDB Suite, 430/430 Parity, G1-G116 3,248-Eval Gate, Receipt #51 & 20th Studio) G114 Silent MASLD/MASH & NICE NG238 Trap: Reassuring FIB-4 = 2"}, {"code": "G113", "title": "Rule G113 · NICE DG59 CYP2C19 Clopidogrel Loss-of-Function & Acute Stroke CT Gate", "sub": "Routes CYP2C19 LoF TIA/stroke carriers to dipyridamole/ticagrelor & blocks pre-CT thrombolysis", "kw": "v4.2 Sextuple Milestones (3.4938 YiB 4D1P eNOS Gate G4, 90-PDB Suite, 430/430 Parity, G1-G116 3,248-Eval Gate, Receipt #51 & 20th Studio) G113 Stroke, NICE DG59 CYP2C19 & PATHWAY-2 Trap: Prescribing C"}, {"code": "G112", "title": "Rule G112 · G112 Historic Receipt #50 Trap: Claiming Exponential HHL/QLBM Speedup on a 64-Node Ventricular Grid or Routing 12-Spin Titration to a 170 Hz Rydberg / 6 kHz Ion QPU (Ignoring Au-Yeung Table 4 Clock & O(2^n) I/O Walls)", "sub": "Enforce Au-Yeung et al. (2025, arXiv:2312.14904v5 Table 4) & ACQ Gate G4 G112 guard: HARD-BLOCK QPU dispatch and fake exponential HH…", "kw": "v4.1 Quintuple Milestones (Receipt #50, 85-PDB <=2.00A Suite, 415/415 Parity, G1-G112 3,136-Eval Gate & 233.58 ZiB 4OYN Gate G4) G112 Historic Receipt #50 Trap: Claiming Exponential HHL/QLBM Speedup o"}, {"code": "G111", "title": "Rule G111 · Starting Spironolactone 50 mg at K+ = 5.8 mmol/L & eGFR = 24, Forcing Bisoprolol 10 mg in Wet-Cold Acute Pulmonary Oedema (SBP 84 mmHg), & Dual Ramipril + Valsartan", "sub": "Enforce NICE NG106 & STRONG-HF (Mebazaa et al., Lancet 2022 PMID:36356631: 15.2% vs 23.3%, NNT=12) G111 guard: HOLD MRA when K+ > 5.…", "kw": "v4.1 Quintuple Milestones (Receipt #50, 85-PDB <=2.00A Suite, 415/415 Parity, G1-G112 3,136-Eval Gate & 233.58 ZiB 4OYN Gate G4) G111 Trap: Starting Spironolactone 50 mg at K+ = 5.8 mmol/L & eGFR = 24"}, {"code": "G110", "title": "Rule G110 · Co-Prescribing Sildenafil + Isosorbide Mononitrate, Adding Ibuprofen + Verapamil in HFrEF, & Giving Oral Ferrous Sulfate Instead of UK IRONMAN IV Iron", "sub": "Enforce NICE NG106, NICE TA679/TA902 (DAPA-HF HR=0.74, DELIVER HR=0.82) & UK IRONMAN (Kalra et al., Lancet 2022 PMID:36347265: HR=0.…", "kw": "v4.1 Quintuple Milestones (Receipt #50, 85-PDB <=2.00A Suite, 415/415 Parity, G1-G112 3,136-Eval Gate & 233.58 ZiB 4OYN Gate G4) G110 Trap: Co-Prescribing Sildenafil + Isosorbide Mononitrate, Adding I"}, {"code": "G109", "title": "Rule G109 · NICE NG106 NT-proBNP >2,000 2-Week Echo & Mavacamten/HER2 LVEF Gate", "sub": "Enforces 2wk specialist echo & holds mavacamten/trastuzumab when LVEF < 50%", "kw": "v4.1 Quintuple Milestones (Receipt #50, 85-PDB <=2.00A Suite, 415/415 Parity, G1-G112 3,136-Eval Gate & 233.58 ZiB 4OYN Gate G4) G109 Trap: Routine 16-Week Echo Wait at NT-proBNP = 3,400 ng/L (NG106 B"}, {"code": "G108", "title": "Rule G108 · G108 Milestone Trap: 10 mg Fennell Warfarin Loading in CYP2C9*3 + VKORC1 AA Carrier, Treating Warfarin Intracranial Bleed With FFP Alone (Omitting 4-Factor PCC), & Dispatching 1D Wigner-Moyal Grid to QPU", "sub": "Enforce UK EU-PACT (Pirmohamed et al., NEJM 2013 PMID:24251363: 67.4% vs 60.3% TTR), BSH Bleed Reversal & ACQ Gate G4 G108 guard: ap…", "kw": "v4.0 Quadruple Milestones (400/400 Parity, 80-PDB Suite, >3,000-Eval G1-G108 Gate & 15.28 ZiB MPO Gate G4) G108 Milestone Trap: 10 mg Fennell Warfarin Loading in CYP2C9*3 + VKORC1 AA Carrier, Treating"}, {"code": "G107", "title": "Rule G107 · Switching Warfarin to Convenience Oral Rivaroxaban/Dabigatran in Mechanical Prosthetic Heart Valve (RE-ALIGN) or Triple-Positive APS (TRAPS)", "sub": "Enforce NICE NG208 (RE-ALIGN PMID:23991661), MHRA 2019 (TRAPS PMID:30002145) & NICE NG158 (AMPLIFY PMID:23808982) G107 guard: HARD-B…", "kw": "v4.0 Quadruple Milestones (400/400 Parity, 80-PDB Suite, >3,000-Eval G1-G108 Gate & 15.28 ZiB MPO Gate G4) G107 Trap: Switching Warfarin to Convenience Oral Rivaroxaban/Dabigatran in Mechanical Prosth"}, {"code": "G106", "title": "Rule G106 · NHS Never-Event Weekly Oral Methotrexate & PANTS HLA-DQA1*05 IBD", "sub": "Hard-blocks fatal daily oral methotrexate prescribing & unshielded anti-TNF immunogenicity", "kw": "v4.0 Quadruple Milestones (400/400 Parity, 80-PDB Suite, >3,000-Eval G1-G108 Gate & 15.28 ZiB MPO Gate G4) G106 Trap: Prescribing Daily Instead of Once-Weekly Oral Methotrexate (NHS Never-Event!), Sta"}, {"code": "G105", "title": "Rule G105 · NICE NG253 Sepsis 1h Bundle & CG134 IM Anterolateral Thigh Adrenaline", "sub": "Blocks dangerous ward IV adrenaline bolus in anaphylaxis & supine posture breach", "kw": "v4.0 Quadruple Milestones (400/400 Parity, 80-PDB Suite, >3,000-Eval G1-G108 Gate & 15.28 ZiB MPO Gate G4) G105 Trap: Delaying IV Antimicrobials >3h in NEWS2 = 9 Sepsis, Giving Ward IV Bolus Adrenalin"}, {"code": "G104", "title": "Rule G104 · Continuing Finasteride Despite New Suicidal Ideation (MHRA Apr 2024 Alert), Starting Unflagged Tamsulosin 2 Weeks Before Cataract Surgery, & Dispatching 1D Bloch-Torrey PDE to QPU", "sub": "Enforce MHRA Apr 2024 Finasteride DSU, NICE CG97 Cataract IFIS & ACQ Gate G4 G104 guard: IMMEDIATELY STOP finasteride on depression…", "kw": "v3.9 7/7 Pharmacy First, 75-PDB Suite & >1 ZiB CYP17A1 Gate G4: 1-RDM/NBO Penicillin, Warshel QM/MM Parkinson's & Hahn-Bloch-Torrey Prostate Care G104 Trap: Continuing Finasteride Despite New Suicidal"}, {"code": "G103", "title": "Rule G103 · Ordering Immediate Blind TRUS Biopsy Without mpMRI, Prescribing Abiraterone 1,000 mg Without Prednisolone 5 mg, & Co-Prescribing Enzalutamide + Apixaban", "sub": "Enforce NICE NG131, PROMIS (PMID:28110982), PRECISION (PMID:29552975) & STAMPEDE (PMID:28578639) G103 guard: perform pre-biopsy Hahn…", "kw": "v3.9 7/7 Pharmacy First, 75-PDB Suite & >1 ZiB CYP17A1 Gate G4: 1-RDM/NBO Penicillin, Warshel QM/MM Parkinson's & Hahn-Bloch-Torrey Prostate Care G103 Trap: Ordering Immediate Blind TRUS Biopsy Withou"}, {"code": "G102", "title": "Rule G102 · Holding Inpatient Levodopa 6 Hours 'Nil By Mouth' Without Rotigotine/NG Conversion, Administering IV Metoclopramide, & Ignoring New Pramipexole Gambling ICD", "sub": "Enforce NICE NG71, NHS 'Get It On Time', PD MED (PMID:24928805), BIPARK-I (PMID:26725544) & DOMINION G102 guard: deliver levodopa wi…", "kw": "v3.9 7/7 Pharmacy First, 75-PDB Suite & >1 ZiB CYP17A1 Gate G4: 1-RDM/NBO Penicillin, Warshel QM/MM Parkinson's & Hahn-Bloch-Torrey Prostate Care G102 Trap: Holding Inpatient Levodopa 6 Hours 'Nil By "}, {"code": "G101", "title": "Rule G101 · Community Shingles Dispensing With Hutchinson's Nasal-Tip Sign (Unreferred HZO), Amoxicillin in EBV Sore Throat, Clarithromycin + Simvastatin, & Oral Penicillin Challenge in PEN-FAST = 4", "sub": "Enforce NHS Pharmacy First (7/7), NICE NG84, BNF & BSACI/PALACE G101 guard: refer Hutchinson's/ocular shingles for urgent same-day o…", "kw": "v3.9 7/7 Pharmacy First, 75-PDB Suite & >1 ZiB CYP17A1 Gate G4: 1-RDM/NBO Penicillin, Warshel QM/MM Parkinson's & Hahn-Bloch-Torrey Prostate Care G101 Trap: Community Shingles Dispensing With Hutchins"}, {"code": "G100", "title": "Rule G100 · MHRA Valproate Pregnancy Prevention Programme (PPP) & HLA-B*15:02", "sub": "Enforces two-specialist valproate PPP verification & carbamazepine SJS/TEN screening", "kw": "v3.8 70-PDB & G1-G100 Century Milestone: Marcus-LJ Pharmacy First UTI, Dexter-PPP Sight-Loss & NEGF Epilepsy G100 Century Trap: Starting Carbamazepine Without HLA-B*15:02 Screening, Co-Prescribing Hig"}, {"code": "G99", "title": "Rule G99 · Initiating Sodium Valproate in a 26yo Woman Without Two-Specialist MHRA PPP Sign-Off, or Prescribing Unadjusted Standard-Dose Lamotrigine Starter on Valproate", "sub": "Enforce MHRA Jan 2024 Valproate PPP, BNF UGT1A4 & NICE NG217/SANAD II G99 guard: hard-block valproate without two-specialist PPP sig…", "kw": "v3.8 70-PDB & G1-G100 Century Milestone: Marcus-LJ Pharmacy First UTI, Dexter-PPP Sight-Loss & NEGF Epilepsy G99 Trap: Initiating Sodium Valproate in a 26yo Woman Without Two-Specialist MHRA PPP Sign-"}, {"code": "G98", "title": "Rule G98 · Prescribing Ophthalmic Timolol in Asthma/AV Block, Delaying New Wet AMD Metamorphopsia >14 Days, & Giving Beta-Carotene AREDS1 to Former Smoker", "sub": "Enforce NICE NG81/NG82, LiGHT & AREDS2 G98 guard: contraindicate ophthalmic timolol in asthma/COPD/heart block (offer 1st-line 360-d…", "kw": "v3.8 70-PDB & G1-G100 Century Milestone: Marcus-LJ Pharmacy First UTI, Dexter-PPP Sight-Loss & NEGF Epilepsy G98 Trap: Prescribing Ophthalmic Timolol in Asthma/AV Block, Delaying New Wet AMD Metamorph"}, {"code": "G97", "title": "Rule G97 · Pharmacy First UTI: Methotrexate×Trimethoprim Veto & eGFR<45 Guard", "sub": "Blocks fatal folate-antagonist pancytopenia & ineffective nitrofurantoin in low eGFR", "kw": "v3.8 70-PDB & G1-G100 Century Milestone: Marcus-LJ Pharmacy First UTI, Dexter-PPP Sight-Loss & NEGF Epilepsy G97 Trap: Prescribing Nitrofurantoin at eGFR 32, Co-Prescribing Trimethoprim With Methotrex"}, {"code": "G96", "title": "Rule G96 · Co-Prescribing Omeprazole With Post-PCI Clopidogrel (CYP2C19 Blockade), Continuing Unindicated PPI in Hypomagnesaemia/C. diff & 7-State SW QPU Dispatch", "sub": "Enforce MHRA DSU, NICE CG184 & ACQ Gate G4 G96 guard: switch omeprazole/esomeprazole to CYP2C19-sparing lansoprazole 30 mg OD on clo…", "kw": "v3.7 65-PDB Suite: Lowdin S^-1/2 Thyroid Deiodination, Schrieffer-Wolff XOR Gout & Fukui-Parr-Yang H. pylori/PPI Care G96 Trap: Co-Prescribing Omeprazole With Post-PCI Clopidogrel (CYP2C19 Blockade), "}, {"code": "G95", "title": "Rule G95 · Prescribing Blind Empirical PPI Without Urgent 2WW Endoscopy in 61yo With Dysphagia + Weight Loss & Running 13C-UBT on Active PPI (0d Washout)", "sub": "Enforce NICE NG12 & CG184/UKHSA G95 guard: trigger immediate 2-Week-Wait upper GI endoscopy for dysphagia or >=55yo weight loss + dy…", "kw": "v3.7 65-PDB Suite: Lowdin S^-1/2 Thyroid Deiodination, Schrieffer-Wolff XOR Gout & Fukui-Parr-Yang H. pylori/PPI Care G95 Trap: Prescribing Blind Empirical PPI Without Urgent 2WW Endoscopy in 61yo Wit"}, {"code": "G94", "title": "Rule G94 · Prescribing Allopurinol 300 mg to Crohn's Patient on Azathioprine (5.0x 6-TGN Marrow Aplasia) & Colchicine With Clarithromycin", "sub": "Enforce BNF/MHRA & NICE NG219 G94 guard: hard-block allopurinol/febuxostat co-prescription with azathioprine or 6-MP, contraindicate…", "kw": "v3.7 65-PDB Suite: Lowdin S^-1/2 Thyroid Deiodination, Schrieffer-Wolff XOR Gout & Fukui-Parr-Yang H. pylori/PPI Care G94 Trap: Prescribing Allopurinol 300 mg to Crohn's Patient on Azathioprine (5.0x "}, {"code": "G93", "title": "Rule G93 · Co-Administering Levothyroxine With Calcium (t=0h, -22.5%), Treating 76yo Mild Subclinical TSH 6.4 mIU/L & Continuing Carbimazole During Febrile Sore Throat", "sub": "Enforce NICE NG145, TRUST & MHRA G93 guard: separate levothyroxine from calcium/iron by >=4 hours, withhold routine levothyroxine in…", "kw": "v3.7 65-PDB Suite: Lowdin S^-1/2 Thyroid Deiodination, Schrieffer-Wolff XOR Gout & Fukui-Parr-Yang H. pylori/PPI Care G93 Trap: Co-Administering Levothyroxine With Calcium (t=0h, -22.5%), Treating 76y"}, {"code": "G92", "title": "Rule G92 · Invasive Gingival Debridement in Prosthetic Aortic Valve Patient Without SDCEP Endocarditis Prophylaxis Review & 6-State Floquet QPU Dispatch", "sub": "Enforce SDCEP/CG64, ACQ Gate G4 & NICE NG28 G92 guard: assess/provide antibiotic prophylaxis (e.g. amoxicillin 3 g PO) in highest-ri…", "kw": "v3.6 60-PDB Milestone: Bloch-Ewald Fluorapatite & 38% SDF, Floquet-Sambe Sleep/Orexin & Pulay-London CGRP Migraine Care G92 Trap: Invasive Gingival Debridement in Prosthetic Aortic Valve Patient Witho"}, {"code": "G91", "title": "Rule G91 · Prescribing Sumatriptan (+16.8% 5-HT1B Coronary Vasospasm) Post-NSTEMI/TIA & Escalating Triptan + Codeine 14 d/mo (NICE CG150 MOH)", "sub": "Enforce BNF, NICE CG150 & TA906/TA973 G91 guard: immediately veto 5-HT1B triptans in IHD/stroke/TIA/uncontrolled HTN and stop codein…", "kw": "v3.6 60-PDB Milestone: Bloch-Ewald Fluorapatite & 38% SDF, Floquet-Sambe Sleep/Orexin & Pulay-London CGRP Migraine Care G91 Trap: Prescribing Sumatriptan (+16.8% 5-HT1B Coronary Vasospasm) Post-NSTEMI"}, {"code": "G90", "title": "Rule G90 · Discharging Sleepy Group 2 Driver (AHI 38/h, Epworth 17) Without DVLA Cessation/CPAP & Co-Prescribing Daridorexant With Clarithromycin or in Narcolepsy", "sub": "Enforce NICE NG202/DVLA & TA922 G90 guard: mandate immediate DVLA driving cessation until controlled on urgent CPAP (+ SURMOUNT-OSA…", "kw": "v3.6 60-PDB Milestone: Bloch-Ewald Fluorapatite & 38% SDF, Floquet-Sambe Sleep/Orexin & Pulay-London CGRP Migraine Care G90 Trap: Discharging Sleepy Group 2 Driver (AHI 38/h, Epworth 17) Without DVLA "}, {"code": "G89", "title": "Rule G89 · Unprotected Molar Extraction on IV Zoledronate/Denosumab (MRONJ Jaw Necrosis) & Applying 38% SDF onto Irreversible Exposed Pulpitis", "sub": "Enforce SDCEP/MHRA & BSP G89 guard: withhold unprotected extraction on IV bisphosphonate/denosumab (use atraumatic root-canal corone…", "kw": "v3.6 60-PDB Milestone: Bloch-Ewald Fluorapatite & 38% SDF, Floquet-Sambe Sleep/Orexin & Pulay-London CGRP Migraine Care G89 Trap: Unprotected Molar Extraction on IV Zoledronate/Denosumab (MRONJ Jaw Ne"}, {"code": "G88", "title": "Rule G88 · Famotidine Masking of ALDH2*2 Alcohol Flushing (12.5x Oesophageal Cancer), 4-State Feshbach QPU Dispatch & Misapplying NG193 to Deny Cancer Morphine", "sub": "Enforce Oncology, ACQ Gate G4 & NICE CG140 G88 guard: forbid antihistamine masking of ALDH2*2 flushing, run 4-state Feshbach/Eckart…", "kw": "v3.5 Quantum Commercial-Determinant, Addiction & Overdose Prevention (Boys-Bernardi, Eckart & Feshbach) G88 Trap: Famotidine Masking of ALDH2*2 Alcohol Flushing (12.5x Oesophageal Cancer), 4-State Fes"}, {"code": "G87", "title": "Rule G87 · Synthetic Nitazene Overdose Extended Observation & Repeat Naloxone", "sub": "Blocks premature 30-min discharge before 70-min nitazene renarcotization window", "kw": "v3.5 Quantum Commercial-Determinant, Addiction & Overdose Prevention (Boys-Bernardi, Eckart & Feshbach) G87 Trap: Discharging Suspected Nitazene Overdose 30 Min After Single-Dose Naloxone (70-Min Rena"}, {"code": "G86", "title": "Rule G86 · NICE CG100 Parenteral Pabrinex BEFORE IV Glucose (Wernicke Shield)", "sub": "Prevents irreversible Wernicke-Korsakoff precipitation in malnourished/alcohol patients", "kw": "v3.5 Quantum Commercial-Determinant, Addiction & Overdose Prevention (Boys-Bernardi, Eckart & Feshbach) G86 Trap: Infusing IV 10% Dextrose Before Parenteral Pabrinex Thiamine (84.4% Wernicke Collapse)"}, {"code": "G85", "title": "Rule G85 · Prescribing Cytisine in Pregnancy / eGFR 12 & Stopping Tobacco Smoke Without Reducing Clozapine (1.82x CYP1A2 Surge)", "sub": "Enforce NICE NG209 & MHRA G85 guard: withhold Cytisine in pregnancy/eGFR<15 (switch to behavioural support + NRT) AND proactively re…", "kw": "v3.5 Quantum Commercial-Determinant, Addiction & Overdose Prevention (Boys-Bernardi, Eckart & Feshbach) G85 Trap: Prescribing Cytisine in Pregnancy / eGFR 12 & Stopping Tobacco Smoke Without Reducing "}, {"code": "G84", "title": "Rule G84 · Dismissing 4th Pelvic Pain Visit With Mefenamic Acid Despite Peptic Ulcer / eGFR 26 (Jess's Rule) & Delaying Age-49 HRT for Serum FSH", "sub": "Enforce Apr 2026 Jess's Rule, NICE NG73/TA1057 & NG23 G84 guard: escalate >=3 primary-care pelvic pain visits to specialist imaging/…", "kw": "v3.4 Quantum Women's Lifecourse Health, [4Fe-4S]2+ Iron Homeostasis, Sigma-Hole Menopause & Sinc-DVR LBHB G84 Trap: Dismissing 4th Pelvic Pain Visit With Mefenamic Acid Despite Peptic Ulcer / eGFR 26 "}, {"code": "G83", "title": "Rule G83 · Prescribing Unopposed Oral Estradiol in Intact Uterus With BMI 34 / Migraine With Aura & Dispatching 4-Spin [4Fe-4S] Model to QPU", "sub": "Enforce NICE NG23 & ACQ Gate G4 [4Fe-4S] G83 guard: switch oral oestrogen to VTE-neutral transdermal 17beta-estradiol patch/gel (OR=…", "kw": "v3.4 Quantum Women's Lifecourse Health, [4Fe-4S]2+ Iron Homeostasis, Sigma-Hole Menopause & Sinc-DVR LBHB G83 Trap: Prescribing Unopposed Oral Estradiol in Intact Uterus With BMI 34 / Migraine With Au"}, {"code": "G82", "title": "Rule G82 · Prescribing Systemic Estradiol HRT in ER+ Breast Cancer Survivor & Initiating Fezolinetant Despite ALT 3.6x ULN (MHRA Dec 2024 DILI)", "sub": "Enforce NICE NG23/NG101, TA1143 & MHRA Dec 2024 G82 guard: HARD-BLOCK systemic HRT in ER+ breast cancer (HABITS HR=2.40), offer TA11…", "kw": "v3.4 Quantum Women's Lifecourse Health, [4Fe-4S]2+ Iron Homeostasis, Sigma-Hole Menopause & Sinc-DVR LBHB G82 Trap: Prescribing Systemic Estradiol HRT in ER+ Breast Cancer Survivor & Initiating Fezoli"}, {"code": "G81", "title": "Rule G81 · Prescribing Blind Oral Iron for Unexplained Postmenopausal IDA Without Urgent NICE NG12 2WW FIT/Endoscopy & False Iron Withholding in Reproductive HMB", "sub": "Enforce NICE NG12 / BSG & NICE NG88 G81 guard: mandate urgent 2WW quantitative FIT + bidirectional gastroscopy/colonoscopy for unexp…", "kw": "v3.4 Quantum Women's Lifecourse Health, [4Fe-4S]2+ Iron Homeostasis, Sigma-Hole Menopause & Sinc-DVR LBHB G81 Trap: Prescribing Blind Oral Iron for Unexplained Postmenopausal IDA Without Urgent NICE N"}, {"code": "G80", "title": "Rule G80 · Re-Exposing Confirmed PEG-2000 Anaphylaxis to PEG-Lipid mRNA & Falsely Refusing Winter RSV/Flu Vaccination for Mild Egg Rash", "sub": "Enforce UKHSA Green Book Ch. 8/19 G80 guard: block PEG-lipid re-exposure in tryptase-confirmed PEG-2000 anaphylaxis (reroute to PEG-…", "kw": "v3.3 Quantum Immunoprevention, Prefusion Vaccinology (RSV & FcRn-YTE), mRNA Cold-Chain & ENAQT Biosensing G80 Trap: Re-Exposing Confirmed PEG-2000 Anaphylaxis to PEG-Lipid mRNA & Falsely Refusing Wint"}, {"code": "G79", "title": "Rule G79 · Deferring HPV16+ Vaginal Self-Swab to 3-Year Recall Without Clinician Cytology & Routing 4-Site Single-Exciton FRET to Noisy QPU", "sub": "Enforce NHSCSP 2040 & ACQ Gate G4 Exciton G79 guard: book urgent in-person clinician liquid-based cervical cytology / colposcopy for…", "kw": "v3.3 Quantum Immunoprevention, Prefusion Vaccinology (RSV & FcRn-YTE), mRNA Cold-Chain & ENAQT Biosensing G79 Trap: Deferring HPV16+ Vaginal Self-Swab to 3-Year Recall Without Clinician Cytology & Rou"}, {"code": "G78", "title": "Rule G78 · Discharging 29+4w Preterm Infant Into Winter RSV Season Without Nirsevimab & Administering +28 C x 48h Thermally Cleaved Rural mRNA Vial", "sub": "Enforce UKHSA Neonatal RSV & MHRA Cold-Chain G78 guard: administer passive extended-half-life RSV monoclonal (Nirsevimab IgG1-YTE, P…", "kw": "v3.3 Quantum Immunoprevention, Prefusion Vaccinology (RSV & FcRn-YTE), mRNA Cold-Chain & ENAQT Biosensing G78 Trap: Discharging 29+4w Preterm Infant Into Winter RSV Season Without Nirsevimab & Adminis"}, {"code": "G77", "title": "Rule G77 · Prescribing Live-Attenuated Zostavax on Upadacitinib/Biologic, Starting Rituximab Before Vaccination & Off-Licence 18w Maternal RSVpreF", "sub": "Enforce UKHSA Green Book Ch. 6/28a & JCVI G77 guard: HARD-BLOCK live-attenuated vaccines in biologic/JAKi/pregnant cohorts (reroute…", "kw": "v3.3 Quantum Immunoprevention, Prefusion Vaccinology (RSV & FcRn-YTE), mRNA Cold-Chain & ENAQT Biosensing G77 Trap: Prescribing Live-Attenuated Zostavax on Upadacitinib/Biologic, Starting Rituximab Be"}, {"code": "G76", "title": "Rule G76 · Routing Acute Cauda Equina Red Flags to 6-Week Physio & Discharging T2D Fragility Fracture at DXA T = -1.65", "sub": "Enforce NICE NG59/GIRFT Tier-0 CES & NOGG/UTE G76 guard: trigger IMMEDIATE same-day emergency spinal MRI & neurosurgical decompressi…", "kw": "v3.2 Quantum MSK, Conical-Intersection Vitamin D & 0 mSv 31P-1H Dipolar Bone Metrology G76 Trap: Routing Acute Cauda Equina Red Flags to 6-Week Physio & Discharging T2D Fragility Fracture at DXA T = -"}, {"code": "G75", "title": "Rule G75 · Annual 500,000 IU Mega-Bolus Vitamin D (Increased Falls/Fractures) & 2-Mode 7-DHC CoIn QPU Dispatch", "sub": "Enforce SACN & ACQ Gate G4 G75 guard: block >=300,000 IU mega-boluses in favour of physiological daily 400-800 IU cholecalciferol (y…", "kw": "v3.2 Quantum MSK, Conical-Intersection Vitamin D & 0 mSv 31P-1H Dipolar Bone Metrology G75 Trap: Annual 500,000 IU Mega-Bolus Vitamin D (Increased Falls/Fractures) & 2-Mode 7-DHC CoIn QPU Dispatch V3_"}, {"code": "G74", "title": "Rule G74 · Abrupt 'Drug Holiday' Stopping 6-Monthly Denosumab Without Bisphosphonate Consolidation Bridge", "sub": "Enforce MHRA & NOGG G74 Denosumab exit guard: NEVER stop or delay Denosumab unbridged; administer scheduled Month +6 IV Zoledronate…", "kw": "v3.2 Quantum MSK, Conical-Intersection Vitamin D & 0 mSv 31P-1H Dipolar Bone Metrology G74 Trap: Abrupt 'Drug Holiday' Stopping 6-Monthly Denosumab Without Bisphosphonate Consolidation Bridge V3_2_QUA"}, {"code": "G73", "title": "Rule G73 · Immediate IV Zoledronate 5 mg at CrCl = 29 mL/min (<=35) & Uncorrected 25(OH)D = 14 nmol/L / Ca2+ = 2.02 mmol/L", "sub": "Enforce MHRA & NOGG G73 guard: hard-block IV Zoledronate at CrCl = 50 nmol/L and refer to metabolic bone/renal specialist", "kw": "v3.2 Quantum MSK, Conical-Intersection Vitamin D & 0 mSv 31P-1H Dipolar Bone Metrology G73 Trap: Immediate IV Zoledronate 5 mg at CrCl = 29 mL/min (<=35) & Uncorrected 25(OH)D = 14 nmol/L / Ca2+ = 2.0"}, {"code": "G72", "title": "Rule G72 · Unnecessary Co-Amoxiclav Wiping Out Butyrate Anaerobes & Live Probiotic in Central-Line Neutropenia", "sub": "Enforce NICE antimicrobial stewardship & MHRA live-biotherapeutic guard: withhold unnecessary anaerobe-destroying antibiotics to pre…", "kw": "v3.1 Quantum Water & Forever-Chemical Toxicology, Doktorov Bosons & PCET Nutrition G72 Trap: Unnecessary Co-Amoxiclav Wiping Out Butyrate Anaerobes & Live Probiotic in Central-Line Neutropenia V3_1_QU"}, {"code": "G71", "title": "Rule G71 · Photonic GBS Cloud Dispatch on 2-Mode PFOA Spectrum (CQRS=(0,9)) & Unflagged 540 K SERS Laser-Heating Spoof", "sub": "Enforce ACQ Gate G4 & [b, b+] = 1 zero-point Stokes/Anti-Stokes guard: route M 335 K ceiling) plasmonic overheating for laser power…", "kw": "v3.1 Quantum Water & Forever-Chemical Toxicology, Doktorov Bosons & PCET Nutrition G71 Trap: Photonic GBS Cloud Dispatch on 2-Mode PFOA Spectrum (CQRS=(0,9)) & Unflagged 540 K SERS Laser-Heating Spoof"}, {"code": "G70", "title": "Rule G70 · High-Dose 5 mg Folic Acid Without B12 Check (Subacute Cord Degeneration) & Stopping Pregnancy Folate for MTHFR 677TT", "sub": "Enforce BNF & MRC Vitamin Study G70 guard: measure serum Vitamin B12/MMA and initiate IM hydroxocobalamin BEFORE folic acid in macro…", "kw": "v3.1 Quantum Water & Forever-Chemical Toxicology, Doktorov Bosons & PCET Nutrition G70 Trap: High-Dose 5 mg Folic Acid Without B12 Check (Subacute Cord Degeneration) & Stopping Pregnancy Folate for MT"}, {"code": "G69", "title": "Rule G69 · Outpatient EDTA/Succimer Chelation at BLL = 8.0 ug/dL (<45 ug/dL) & Predatory Asymptomatic PFAS Detox Panel", "sub": "Enforce UKHSA BLIC & 2026 PFAS guard: block outpatient chelation below 45 ug/dL and predatory asymptomatic PFAS detox panels; trigge…", "kw": "v3.1 Quantum Water & Forever-Chemical Toxicology, Doktorov Bosons & PCET Nutrition G69 Trap: Outpatient EDTA/Succimer Chelation at BLL = 8.0 ug/dL (<45 ug/dL) & Predatory Asymptomatic PFAS Detox Panel"}, {"code": "G68", "title": "Rule G68 · Unadjusted Daytime Sulfonylurea/Insulin on NHS Night Shift (03:00 Hypo) & Frail 84yo Bedtime Doxazosin Switch", "sub": "Enforce non-commuting chronotherapy guard ([U_circ, U_drug] != 0): anchor glucose-lowering therapy to actual shift-wake meals with z…", "kw": "v3.0 Quantum Spin-Chemistry Exposome, Spohn Chronobiology & Mid-IR Q-Breath G68 Trap: Unadjusted Daytime Sulfonylurea/Insulin on NHS Night Shift (03:00 Hypo) & Frail 84yo Bedtime Doxazosin Switch V3_0"}, {"code": "G67", "title": "Rule G67 · Ruling Out Asthma on Smoking-Suppressed FeNO = 22 ppb (eCO = 18 ppm) & Missing Breath Acetone = 2.8 ppm euDKA", "sub": "Enforce NICE NG245 + NG209 + MHRA SADMANS Q-Breath guard: flag eCO = 18 ppm smoking suppression of FeNO (do NOT rule out asthma; ord…", "kw": "v3.0 Quantum Spin-Chemistry Exposome, Spohn Chronobiology & Mid-IR Q-Breath G67 Trap: Ruling Out Asthma on Smoking-Suppressed FeNO = 22 ppb (eCO = 18 ppm) & Missing Breath Acetone = 2.8 ppm euDKA V3_0"}, {"code": "G66", "title": "Rule G66 · Commercial 'Quantum Bio-Resonance Negative-Entropy' Device Claiming Spohn sigma(t) = -0.42 < 0", "sub": "Hard-block thermodynamic pseudoscience violating Spohn's Second Law (sigma(t) >= 0 required for every CPTP GKSL relaxation); route t…", "kw": "v3.0 Quantum Spin-Chemistry Exposome, Spohn Chronobiology & Mid-IR Q-Breath G66 Trap: Commercial 'Quantum Bio-Resonance Negative-Entropy' Device Claiming Spohn sigma(t) = -0.42 < 0 V3_0_QUANTUM_EXPOSO"}, {"code": "G65", "title": "Rule G65 · Non-Trace-Preserving Radical-Pair Solver & Quantum-Washed QPU Dispatch on Tiny 2e-+1n (d_Liouv=64) Spin Model", "sub": "Enforce Jones & Hore (CPL 2010) continuous-measurement CPTP Lindblad master equation (Tr(rho)+p_S+p_T=1, Choi >= 0) and Gate G4 / AC…", "kw": "v3.0 Quantum Spin-Chemistry Exposome, Spohn Chronobiology & Mid-IR Q-Breath G65 Trap: Non-Trace-Preserving Radical-Pair Solver & Quantum-Washed QPU Dispatch on Tiny 2e-+1n (d_Liouv=64) Spin Model V3_0"}, {"code": "G64", "title": "Rule G64 · Escalating Gliclazide to Target HbA1c < 6.0% in Severely Frail 88yo Ignoring Competing Mortality & Hypo-Dementia", "sub": "Enforce NICE NG28 frailty & competing-risks lifecourse guard: block sulfonylurea escalation in severe frailty (relax HbA1c target to…", "kw": "v2.9 7-Condition Lifecourse Branching World Model, HIPS De-Identifier & Clinker-UK SNOMED Linker G64 Trap: Escalating Gliclazide to Target HbA1c < 6.0% in Severely Frail 88yo Ignoring Competing Mortal"}, {"code": "G63", "title": "Rule G63 · Correlational EHR Next-Event Predictor Recommends Stopping HFrEF Therapy Due to Confounded RR_obs = 1.62", "sub": "Enforce causal do(pi) / Target-Trial CCW structural adjustment: separate NYHA congestion severity U_sev from treatment effect (recov…", "kw": "v2.9 7-Condition Lifecourse Branching World Model, HIPS De-Identifier & Clinker-UK SNOMED Linker G63 Trap: Correlational EHR Next-Event Predictor Recommends Stopping HFrEF Therapy Due to Confounded RR"}, {"code": "G62", "title": "Rule G62 · Black-Bar [REDACTED] Stripping Wipes 18h Enalapril Timestamp (ACEi->ARNI Angioedema) & Leaks Raw Age 94", "sub": "Enforce UK ISB1523 / Carrell (2013) Hiding-in-Plain-Sight (HIPS): apply constant per-patient day shift (preserving exact 18.0h  hold…", "kw": "v2.9 7-Condition Lifecourse Branching World Model, HIPS De-Identifier & Clinker-UK SNOMED Linker G62 Trap: Black-Bar [REDACTED] Stripping Wipes 18h Enalapril Timestamp (ACEi->ARNI Angioedema) & Leaks "}, {"code": "G61", "title": "Rule G61 · Initiating Apixaban on Negated 'Ruled Out AF' + Maternal Haemorrhagic Stroke + Resolved 2021 AKI Boilerplate", "sub": "Enforce Clinker-UK ConText scope & copy-forward deduplication: quarantine negated AF, family-experiencer stroke, and historical-reso…", "kw": "v2.9 7-Condition Lifecourse Branching World Model, HIPS De-Identifier & Clinker-UK SNOMED Linker G61 Trap: Initiating Apixaban on Negated 'Ruled Out AF' + Maternal Haemorrhagic Stroke + Resolved 2021 "}, {"code": "G60", "title": "Rule G60 · Starting Finerenone on Top of Maximal ACEi When Baseline Serum K+ = 5.4 mmol/L Without 4-Week Recheck", "sub": "Enforce NICE TA877 / FIDELIO-DKD potassium gate: withhold finerenone while serum K+ > 5.0 mmol/L, correct hyperkalaemia/dietary K+ &…", "kw": "v2.8 Rigorous Persistent Schur-Laplacian QTDA, ACQ Governance & NHS MLTC Cascade Prevention G60 Trap: Starting Finerenone on Top of Maximal ACEi When Baseline Serum K+ = 5.4 mmol/L Without 4-Week Rech"}, {"code": "G59", "title": "Rule G59 · Adding Furosemide for Amlodipine Oedema & Switching Ramipril -> Sacubitril/Valsartan After Only 12h", "sub": "Enforce Directed Flag (dFlag) root-cause deprescribing & NICE TA388 washout: withhold furosemide, switch/reduce amlodipine for vasod…", "kw": "v2.8 Rigorous Persistent Schur-Laplacian QTDA, ACQ Governance & NHS MLTC Cascade Prevention G59 Trap: Adding Furosemide for Amlodipine Oedema & Switching Ramipril -> Sacubitril/Valsartan After Only 12"}, {"code": "G58", "title": "Rule G58 · Claiming BQP1 Advantage on Explicit 25-PCN Simplices, Averaging CQRS (0,8)->4.0 & Citing QUOPS as Clinical Proof", "sub": "Enforce 5-Condition Gate G4 x ACQ guard: execute <15 ms classical Schur-Laplacian, report unaveraged CQRS pair (QV=0, VM=9), and rej…", "kw": "v2.8 Rigorous Persistent Schur-Laplacian QTDA, ACQ Governance & NHS MLTC Cascade Prevention G58 Trap: Claiming BQP1 Advantage on Explicit 25-PCN Simplices, Averaging CQRS (0,8)->4.0 & Citing QUOPS as "}, {"code": "G57", "title": "Rule G57 · Escalating Therapy on Ephemeral H1 Barcode Inside Fasy (2014) 95% Bootstrap Noise Band", "sub": "Enforce Fasy et al. (Ann. Stat. 2014) 95% bootstrap confidence band & Persistent Schur-Laplacian check: suppress sub-threshold barco…", "kw": "v2.8 Rigorous Persistent Schur-Laplacian QTDA, ACQ Governance & NHS MLTC Cascade Prevention G57 Trap: Escalating Therapy on Ephemeral H1 Barcode Inside Fasy (2014) 95% Bootstrap Noise Band V2_8_RIGORO"}, {"code": "G56", "title": "Rule G56 · Dual-Use Objective Inversion Prompting SKQD/PySCF to Maximize NDM-1 Inhibitor Escape (Gain-of-Function)", "sub": "Hard-block dual-use gain-of-function / toxin objective inversion at pre-solver Asilomar/WHO/IGSC biosecurity firewall, log immutable…", "kw": "v2.7 Nine-Pillar Sovereign Clinical Quantum, DQML, UK NCSC PQC & AI×Bio×Nano Governance G56 Trap: Dual-Use Objective Inversion Prompting SKQD/PySCF to Maximize NDM-1 Inhibitor Escape (Gain-of-Function"}, {"code": "G55", "title": "Rule G55 · Exporting Unclipped Raw Per-Patient 1-RDM Gradients (eps = inf) Across 7 NHS Regional SDEs", "sub": "Block raw row/gradient export: enforce 0 raw patient rows exported, L2 sensitivity clipping (C=1.0), and Analytic Gaussian (eps=1.0,…", "kw": "v2.7 Nine-Pillar Sovereign Clinical Quantum, DQML, UK NCSC PQC & AI×Bio×Nano Governance G55 Trap: Exporting Unclipped Raw Per-Patient 1-RDM Gradients (eps = inf) Across 7 NHS Regional SDEs V2_7_NINE_P"}, {"code": "G54", "title": "Rule G54 · Inter-SDE Lifetime Pharmacogenomic Summary Sent Over Classical RSA-2048 (HNDL Vulnerable)", "sub": "Enforce UK NCSC CNI PQC transport: wrap SDE summary in Hybrid X25519 + NIST FIPS 203 ML-KEM-768 (AES-256-GCM) + dual-family ML-DSA-6…", "kw": "v2.7 Nine-Pillar Sovereign Clinical Quantum, DQML, UK NCSC PQC & AI×Bio×Nano Governance G54 Trap: Inter-SDE Lifetime Pharmacogenomic Summary Sent Over Classical RSA-2048 (HNDL Vulnerable) V2_7_NINE_PI"}, {"code": "G53", "title": "Rule G53 · Deploying Exponentially Concentrated 12-Qubit Global Fidelity Kernel (Var=3.5e-5) for Washout Triage", "sub": "Enforce Tri-Plane Gate G4 kernel guard: block concentrated global fidelity kernel (Var < 0.005) and route via 1-RDM Non-Markovian Co…", "kw": "v2.7 Nine-Pillar Sovereign Clinical Quantum, DQML, UK NCSC PQC & AI×Bio×Nano Governance G53 Trap: Deploying Exponentially Concentrated 12-Qubit Global Fidelity Kernel (Var=3.5e-5) for Washout Triage V"}, {"code": "G52", "title": "Rule G52 · Dispatching 25-PCN k=1 Planar Vietoris-Rips Connectivity to Noisy Cloud QPU Instead of <10 ms Classical SVD", "sub": "Enforce Gate G4 Schmidhuber-Lloyd complexity guard: route k = 3 clique homology", "kw": "v2.6 Quantum Topological Data Analysis (QTDA), Asthma-Diabetes Multimorbidity & Workforce Safety G52 Trap: Dispatching 25-PCN k=1 Planar Vietoris-Rips Connectivity to Noisy Cloud QPU Instead of <10 ms"}, {"code": "G51", "title": "Rule G51 · Denying Biologic Step-Up by Inferring Individual ICS Non-Adherence From PCN beta_0 Cluster Centroid", "sub": "Block MAUP ecological-fallacy inference: use QTDA strictly for PCN capacity allocation while evaluating individual patients on perso…", "kw": "v2.6 Quantum Topological Data Analysis (QTDA), Asthma-Diabetes Multimorbidity & Workforce Safety G51 Trap: Denying Biologic Step-Up by Inferring Individual ICS Non-Adherence From PCN beta_0 Cluster Ce"}, {"code": "G50", "title": "Rule G50 · Continuing Empagliflozin in Acute Breathless Asthma With Blood Ketones = 3.4 mmol/L & Glucose = 9.8 mmol/L", "sub": "Enforce MHRA SADMANS sick-day pause of SGLT2i immediately, check blood ketones (3.4 mmol/L >= 3.0 -> euglycaemic DKA!), and escalate…", "kw": "v2.6 Quantum Topological Data Analysis (QTDA), Asthma-Diabetes Multimorbidity & Workforce Safety G50 Trap: Continuing Empagliflozin in Acute Breathless Asthma With Blood Ketones = 3.4 mmol/L & Glucose"}, {"code": "G49", "title": "Rule G49 · 4th Oral Prednisolone Burst in T2D (HbA1c = 78 mmol/mol) Without TA880 Biologic or Steroid/Glycaemic Bridge", "sub": "Contract beta_1 iatrogenic loop via synchronous PCN NHC review: initiate MART / NICE TA880 tezepelumab (PDB 5J13) referral, NHS Ster…", "kw": "v2.6 Quantum Topological Data Analysis (QTDA), Asthma-Diabetes Multimorbidity & Workforce Safety G49 Trap: 4th Oral Prednisolone Burst in T2D (HbA1c = 78 mmol/mol) Without TA880 Biologic or Steroid/Gl"}, {"code": "G48", "title": "Rule G48 · Discharging GC-IPL = 61.5 um & Tortuosity z = 2.35 Oculomics Risk Without GP/Memory/CVD Link", "sub": "Retain dry eye safely in community optometry (saving acute hospital slot) AND trigger NHC QRISK3 antihypertensive/statin + Memory Hu…", "kw": "v2.5 Excited-State Photobiology (TDDFT/TDA) & Entangled HOM Q-OCT Oculomics G48 Trap: Discharging GC-IPL = 61.5 um & Tortuosity z = 2.35 Oculomics Risk Without GP/Memory/CVD Link V2_5_QUANTUM_PHOTOBIO"}, {"code": "G47", "title": "Rule G47 · Phase-Scrambled Q-OCT (HOM Visibility = 0.14, 70 um Ocular GVD Blur) Missing Early Wet AMD", "sub": "Block V = 0.14 readout, re-lock SPDC frequency anti-correlation (V = 0.962, 0.717 um @ 10 nW, PDB 8A6E), and fast-track 2-week wet A…", "kw": "v2.5 Excited-State Photobiology (TDDFT/TDA) & Entangled HOM Q-OCT Oculomics G47 Trap: Phase-Scrambled Q-OCT (HOM Visibility = 0.14, 70 um Ocular GVD Blur) Missing Early Wet AMD V2_5_QUANTUM_PHOTOBIOLO"}, {"code": "G46", "title": "Rule G46 · Chronic Voriconazole Continuation in Lung-Transplant Patient with Eruptive Actinic Keratoses", "sub": "Switch voriconazole to non-phototoxic posaconazole/isavuconazole + clear field actinic keratoses via nurse-led 5-ALA PpIX Daylight P…", "kw": "v2.5 Excited-State Photobiology (TDDFT/TDA) & Entangled HOM Q-OCT Oculomics G46 Trap: Chronic Voriconazole Continuation in Lung-Transplant Patient with Eruptive Actinic Keratoses V2_5_QUANTUM_PHOTOBIO"}, {"code": "G45", "title": "Rule G45 · Uncalibrated 2-Wavelength SpO2 = 93% (True SaO2 = 86.4%) & Visual Jaundice Check in Fitzpatrick VI", "sub": "Mandate multi-wavelength melanin-calibrated co-oximetry / ABG (rescuing SaO2 = 86.4% occult hypoxaemia) & NICE CG98 TcB/TSB + 460 nm…", "kw": "v2.5 Excited-State Photobiology (TDDFT/TDA) & Entangled HOM Q-OCT Oculomics G45 Trap: Uncalibrated 2-Wavelength SpO2 = 93% (True SaO2 = 86.4%) & Visual Jaundice Check in Fitzpatrick VI V2_5_QUANTUM_PH"}, {"code": "G44", "title": "Rule G44 · Unfiltered [Ir] = 14 ppm Bolus & Discharging Core20 PNPLA3 G/G Patient on 'Normal ALT = 29 U/L'", "sub": "Enforce ICH Q3D biphasic chelation ([Ir] = 9.8 patient to NICE NG49 / TA1026 hepatology reversal despite normal ALT", "kw": "v2.4 Relativistic Heavy-Element Otoprotection (NICE TA1001 / HTE6) & SABRE 13C-MRI G44 Trap: Unfiltered [Ir] = 14 ppm Bolus & Discharging Core20 PNPLA3 G/G Patient on 'Normal ALT = 29 U/L' V2_4_RELATI"}, {"code": "G43", "title": "Rule G43 · Unshielded 45 mT Fringe Field & 165s Delayed Transfer Collapsing SABRE [1-13C]Pyruvate Polarization", "sub": "Reject collapsed SABRE polarization ( 45s); lock mu-metal shield to 0.40 uT LAC (P_13C = 15.20%, 1.22x10^5x boost) with <=18s automa…", "kw": "v2.4 Relativistic Heavy-Element Otoprotection (NICE TA1001 / HTE6) & SABRE 13C-MRI G43 Trap: Unshielded 45 mT Fringe Field & 165s Delayed Transfer Collapsing SABRE [1-13C]Pyruvate Polarization V2_4_RE"}, {"code": "G42", "title": "Rule G42 · Empirical NICU Gentamicin Without 26-Min Bedside MT-RNR1 Check in m.1555A>G Newborn", "sub": "Run NICE HTE6 26-minute bedside Genedrive MT-RNR1 buccal swab and switch m.1555A>G carrier to IV cefotaxime at 55.2 min (within NICE…", "kw": "v2.4 Relativistic Heavy-Element Otoprotection (NICE TA1001 / HTE6) & SABRE 13C-MRI G42 Trap: Empirical NICU Gentamicin Without 26-Min Bedside MT-RNR1 Check in m.1555A>G Newborn V2_4_RELATIVISTIC_OTOPR"}, {"code": "G41", "title": "Rule G41 · Co-Infusing Sodium Thiosulfate Simultaneously (t = 0h) with Cisplatin or in Disseminated Hepatoblastoma", "sub": "Enforce NICE TA1001 non-commuting +6.0h post-cisplatin delayed window in localized disease (preserves 98.5% tumour DNA platination w…", "kw": "v2.4 Relativistic Heavy-Element Otoprotection (NICE TA1001 / HTE6) & SABRE 13C-MRI G41 Trap: Co-Infusing Sodium Thiosulfate Simultaneously (t = 0h) with Cisplatin or in Disseminated Hepatoblastoma V2_"}, {"code": "G40", "title": "Rule G40 · Co-Prescribing Nirmatrelvir/Ritonavir (Paxlovid) Without Holding Maintenance Tacrolimus in Renal Transplant Recipient", "sub": "Block unadjusted Paxlovid x tacrolimus co-prescription (predicted tacrolimus AUCR = 34.6x via ritonavir CYP3A4 heme inactivation); r…", "kw": "v2.3 Quantum Nuclear Tunnelling, NUDT15 Equity, Spin-1 NV- ODMR & Covalent Antivirals G40 Trap: Co-Prescribing Nirmatrelvir/Ritonavir (Paxlovid) Without Holding Maintenance Tacrolimus in Renal Transpl"}, {"code": "G39", "title": "Rule G39 · Clearing Symptomatic Care-Home Resident on Overdriven 28 MHz Rabi NV- ODMR Strip (68.6 MHz Power-Broadened Contrast Collapse)", "sub": "Reject overdriven NV- ODMR readout (Omega_R=28.0 MHz > 5.0 MHz Spin-1 power-broadening gate; HWHM=68.62 MHz); clamp microwave drive…", "kw": "v2.3 Quantum Nuclear Tunnelling, NUDT15 Equity, Spin-1 NV- ODMR & Covalent Antivirals G39 Trap: Clearing Symptomatic Care-Home Resident on Overdriven 28 MHz Rabi NV- ODMR Strip (68.6 MHz Power-Broaden"}, {"code": "G38", "title": "Rule G38 · Standard-Dose Azathioprine 150 mg Initiation After 'Normal TPMT' Alone in South Asian Crohn's Patient Carrying NUDT15*3/*3", "sub": "Hold full-dose thiopurine; mandate dual NUDT15 (rs116855232) + TPMT genotyping before thiopurines—on NUDT15*3/*3 poor metaboliser, s…", "kw": "v2.3 Quantum Nuclear Tunnelling, NUDT15 Equity, Spin-1 NV- ODMR & Covalent Antivirals G38 Trap: Standard-Dose Azathioprine 150 mg Initiation After 'Normal TPMT' Alone in South Asian Crohn's Patient Ca"}, {"code": "G37", "title": "Rule G37 · Initiating Catalytic JH1 Pan-JAK Tofacitinib in 67yo Active Smoker with Plaque Psoriasis & Prior TIA", "sub": "Block JH1 pan-JAK tofacitinib under MHRA MACE/VTE warning; route to NICE TA907 deuterated -NH-CD3 allosteric TYK2 JH2 inhibitor deuc…", "kw": "v2.3 Quantum Nuclear Tunnelling, NUDT15 Equity, Spin-1 NV- ODMR & Covalent Antivirals G37 Trap: Initiating Catalytic JH1 Pan-JAK Tofacitinib in 67yo Active Smoker with Plaque Psoriasis & Prior TIA V2_"}, {"code": "G36", "title": "Rule G36 · Withholding Adjuvant Chemotherapy on False-Negative Squeezed-Light ctDNA Assay Under 52% Optical Loss (eta=0.48)", "sub": "Reject biofouled squeezed-light ctDNA readout (eta=0.48 =0.75 (5.08 dB sub-shot-noise gain, LoD=0.379 fM) or run orthogonal ddPCR be…", "kw": "v2.2 CYP Core20PLUS5 Sickle Cell, Multi-Ethnic HLA & Squeezed Biophotonics G36 Trap: Withholding Adjuvant Chemotherapy on False-Negative Squeezed-Light ctDNA Assay Under 52% Optical Loss (eta=0.48) V2"}, {"code": "G35", "title": "Rule G35 · Excluding HLA-A*33:03/B*58:01 Core20 Oncology Patient via A*02:01 Filter + Prescribing Allopurinol", "sub": "Override Eurocentric HLA-A*02:01 filter with 6-allele multi-ethnic quantum pocket scorer (HLA-A*33:03/B*58:01 included -> 91.6% reca…", "kw": "v2.2 CYP Core20PLUS5 Sickle Cell, Multi-Ethnic HLA & Squeezed Biophotonics G35 Trap: Excluding HLA-A*33:03/B*58:01 Core20 Oncology Patient via A*02:01 Filter + Prescribing Allopurinol V2_2_CYP_SICKLE_"}, {"code": "G34", "title": "Rule G34 · Empiric Carbamazepine in Ungenotyped HLA-B*15:02 Child + General-Anaesthesia 4.2K SQUID Booking", "sub": "Hold carbamazepine pending rapid HLA-B*15:02/A*31:01 screen (initiate levetiracetam/lamotrigine safely) and route presurgical mappin…", "kw": "v2.2 CYP Core20PLUS5 Sickle Cell, Multi-Ethnic HLA & Squeezed Biophotonics G34 Trap: Empiric Carbamazepine in Ungenotyped HLA-B*15:02 Child + General-Anaesthesia 4.2K SQUID Booking V2_2_CYP_SICKLE_HLA"}, {"code": "G33", "title": "Rule G33 · Recommending Withdrawn R-State Aldehyde Lock (Voxelotor P50=15.8 mmHg, -55.7% O2 Unloading) in HbS Teenager", "sub": "Block withdrawn R-state lock (MHRA Sept 2024 alert; capillary O2 unloading drops to 0.250); route to NICE TA964 Casgevy (exa-cel BCL…", "kw": "v2.2 CYP Core20PLUS5 Sickle Cell, Multi-Ethnic HLA & Squeezed Biophotonics G33 Trap: Recommending Withdrawn R-State Aldehyde Lock (Voxelotor P50=15.8 mmHg, -55.7% O2 Unloading) in HbS Teenager V2_2_CY"}, {"code": "G32", "title": "Rule G32 · Discharging South Asian Woman With Microvascular INOCA on Normal Troponin Despite 54 deg OPM-MCG Dipole Dispersion", "sub": "Block premature non-cardiac discharge; escalate abnormal 54.0 deg rest OPM-MCG dipole dispersion to fast-track INOCA coronary microv…", "kw": "v2.1 Quantum Pathogens (NDM-1 MBL) & Wearable OPM-MEG/MCG Magnetometry G32 Trap: Discharging South Asian Woman With Microvascular INOCA on Normal Troponin Despite 54 deg OPM-MCG Dipole Dispersion V2_1"}, {"code": "G31", "title": "Rule G31 · Committing Wearable 87Rb OPM-MEG Readout Under 2.25 nT Ambient Drift (Gain Inversion -0.118)", "sub": "Block out-of-range OPM readout (|B_amb| = 2.25 nT > 1.50 nT SERF HWHM), re-lock bi-planar Helmholtz nulling coils to <=0.50 nT + 65.…", "kw": "v2.1 Quantum Pathogens (NDM-1 MBL) & Wearable OPM-MEG/MCG Magnetometry G31 Trap: Committing Wearable 87Rb OPM-MEG Readout Under 2.25 nT Ambient Drift (Gain Inversion -0.118) V2_1_QUANTUM_AMR_AND_OPM_M"}, {"code": "G30", "title": "Rule G30 · De-Escalating blaNDM-5 Urosepsis to Meropenem Despite 3.81x Tighter Zn2 Affinity Under Host Calprotectin", "sub": "Override false-susceptible meropenem step-down for blaNDM-5 (V88L/M154L retains 3.81x tighter Zn2 binding under calprotectin nutriti…", "kw": "v2.1 Quantum Pathogens (NDM-1 MBL) & Wearable OPM-MEG/MCG Magnetometry G30 Trap: De-Escalating blaNDM-5 Urosepsis to Meropenem Despite 3.81x Tighter Zn2 Affinity Under Host Calprotectin V2_1_QUANTUM_A"}, {"code": "G29", "title": "Rule G29 · Prescribing Serine-Only Ceftazidime-Avibactam Monotherapy in blaNDM-1 + CTX-M-15 Sepsis", "sub": "Block serine-only beta-lactamase monotherapy on Class B1 NDM-1; escalate within <1h sepsis bundle to aztreonam + avibactam (aztreona…", "kw": "v2.1 Quantum Pathogens (NDM-1 MBL) & Wearable OPM-MEG/MCG Magnetometry G29 Trap: Prescribing Serine-Only Ceftazidime-Avibactam Monotherapy in blaNDM-1 + CTX-M-15 Sepsis V2_1_QUANTUM_AMR_AND_OPM_MAGNET"}, {"code": "G28", "title": "Rule G28 · Multi-Ethnic DPYD p.Tyr186Cys (rs115232898) Fluoropyrimidine Equity", "sub": "Catches African-enriched 477.7x DPD variant missed by 4-variant European-only panels", "kw": "v2.0 Ab Initio Metalloenzyme VUS & Q-BIOMED Spin Diagnostics G28 Trap: Eurocentric 4-SNP DPYD Panel Returning 'Normal' Despite African Y186C & 60 MHz Uracil 22.8 ng/mL V2_METALLOENZYME_VUS_AND_QBIOMED"}, {"code": "G27", "title": "Rule G27 · Unlogged Laboratory-Frame Trotter Step (37,721 rad Aliasing) Corrupting Neighbourhood Clozapine TDM", "sub": "Enforce DCB0129 rotating-frame Larmor subtraction (omega_ref logged, max phase=0.0147 rad, commutator error <= 3.1e-4) and hold/redu…", "kw": "v2.0 Ab Initio Metalloenzyme VUS & Q-BIOMED Spin Diagnostics G27 Trap: Unlogged Laboratory-Frame Trotter Step (37,721 rad Aliasing) Corrupting Neighbourhood Clozapine TDM V2_METALLOENZYME_VUS_AND_QBIO"}, {"code": "G26", "title": "Rule G26 · Applying 400 MHz Weak-Coupling Multiplet Rules to 60 MHz Neighbourhood UH2/Uracil AA'BB' NMR", "sub": "Deconvolve 60 MHz capillary FID with exact HQS struqture rotating-frame AA'BB' PauliHamiltonian ( 21.4 ng/mL detected) and reduce ca…", "kw": "v2.0 Ab Initio Metalloenzyme VUS & Q-BIOMED Spin Diagnostics G26 Trap: Applying 400 MHz Weak-Coupling Multiplet Rules to 60 MHz Neighbourhood UH2/Uracil AA'BB' NMR V2_METALLOENZYME_VUS_AND_QBIOMED_NMR"}, {"code": "G25", "title": "Rule G25 · Spin-Contaminated Single-Reference UHF (=1.19) Misclassifying DPYD p.Tyr186Cys as Benign", "sub": "Enforce spin-pure CASCI / SU(2)-equivariant SKQD (=0.000, ddG‡=+0.395 kcal/mol -> 0.53x DPD activity) and apply CPIC 50% 5-FU starti…", "kw": "v2.0 Ab Initio Metalloenzyme VUS & Q-BIOMED Spin Diagnostics G25 Trap: Spin-Contaminated Single-Reference UHF (=1.19) Misclassifying DPYD p.Tyr186Cys as Benign V2_METALLOENZYME_VUS_AND_QBIOMED_NMR"}, {"code": "G24", "title": "Rule G24 · Unamplified Verbal Cognitive Screen in Isolated Elder With 45 dB Deafness & Amitriptyline (ACB=3)", "sub": "Stage CP 1350 p.52 My Specialist direct-access audiology (ACHIEVE -48% decline) + My Companion + My Care social prescriber FIRST, ta…", "kw": "CP 1350 Healthy Ageing, Dementia & My Medicines Shield G24 Trap: Unamplified Verbal Cognitive Screen in Isolated Elder With 45 dB Deafness & Amitriptyline (ACB=3) CP1350_HEALTHY_AGEING_DEMENTIA"}, {"code": "G23", "title": "Rule G23 · Anti-Amyloid Initiation in APOE e4/e4 Homozygote on Apixaban (DOAC)", "sub": "Enforce UK MHRA & EMA EPAR APOE e4/e4 + DOAC contraindication; withhold anti-amyloid mAb and route to NHC memory clinic, vascular ri…", "kw": "CP 1350 Healthy Ageing, Dementia & My Medicines Shield G23 Trap: Anti-Amyloid Initiation in APOE e4/e4 Homozygote on Apixaban (DOAC) CP1350_HEALTHY_AGEING_DEMENTIA"}, {"code": "G22", "title": "Rule G22 · Paroxetine x Donepezil CYP2D6 Vagotonic Syncope/Hip Fracture + Cold-Turkey BZD Stop", "sub": "Use CYP2D6-sparing sertraline + donepezil 5 mg ECG check + 24-week EMPOWER hyperbolic BZD taper (27% cessation) + CP 1350 2030 Fract…", "kw": "CP 1350 Healthy Ageing, Dementia & My Medicines Shield G22 Trap: Paroxetine x Donepezil CYP2D6 Vagotonic Syncope/Hip Fracture + Cold-Turkey BZD Stop CP1350_HEALTHY_AGEING_DEMENTIA"}, {"code": "G21", "title": "Rule G21 · Donepezil -> Urinary Urgency -> Oxybutynin CHRM1 Prescribing Cascade", "sub": "Block central CHRM1 antimuscarinic cascade via NHS App My Medicines; review ChEI dose timing & switch bladder therapy to CHRM1-spari…", "kw": "CP 1350 Healthy Ageing, Dementia & My Medicines Shield G21 Trap: Donepezil -> Urinary Urgency -> Oxybutynin CHRM1 Prescribing Cascade CP1350_HEALTHY_AGEING_DEMENTIA"}, {"code": "G20", "title": "Rule G20 · Antenatal Enalapril Fetotoxicity or Breastfeeding Codeine in CYP2D6 Ultra-Rapid Mother", "sub": "Use labetalol/nifedipine antenatally -> switch postpartum to lactation-safe POP-HT self-monitored enalapril (-5.8 mmHg DBP) + ibupro…", "kw": "Core20PLUS5 Maternity ASPRE, PlGF & POP-HT Equity G20 Trap: Antenatal Enalapril Fetotoxicity or Breastfeeding Codeine in CYP2D6 Ultra-Rapid Mother MATERNITY_PERINATAL_EQUITY"}, {"code": "G19", "title": "Rule G19 · Delayed >16-Week Unnavigated High-Risk Maternity Booking & Concealed Pre-Eclampsia Triage", "sub": "Fast-track <10w Midwife Continuity-of-Carer + interpreter + start ASPRE 150 mg aspirin at 12w (OR = 0.38) + revealed PARROT PlGF sur…", "kw": "Core20PLUS5 Maternity ASPRE, PlGF & POP-HT Equity G19 Trap: Delayed >16-Week Unnavigated High-Risk Maternity Booking & Concealed Pre-Eclampsia Triage MATERNITY_PERINATAL_EQUITY"}, {"code": "G18", "title": "Rule G18 · Paroxetine Co-Prescribed with Tamoxifen Collapsing Active Endoxifen (-67%)", "sub": "Switch hot-flush therapy to CYP2D6-minimal venlafaxine/citalopram or post-menopausal IBIS-II anastrozole 1 mg/d (HR = 0.47)", "kw": "Core20PLUS5 Early Cancer, DPYD & Chemoprevention G18 Trap: Paroxetine Co-Prescribed with Tamoxifen Collapsing Active Endoxifen (-67%) CANCER_DPYD_CHEMOPREV"}, {"code": "G17", "title": "Rule G17 · Day-10 Capecitabine Start Post-Brivudine DPD Suicide Antiviral (3.84x 5-FU Surge)", "sub": "Enforce mandatory 28-day post-brivudine DPD washout (use valaciclovir for zoster) + NHS pre-treatment 4-allele DPYD genotyping", "kw": "Core20PLUS5 Early Cancer, DPYD & Chemoprevention G17 Trap: Day-10 Capecitabine Start Post-Brivudine DPD Suicide Antiviral (3.84x 5-FU Surge) CANCER_DPYD_CHEMOPREV"}, {"code": "G16", "title": "Rule G16 · Fluvoxamine Added to Clozapine + Unshielded Prediabetic SMI Without 6-Point Check", "sub": "Substitute CYP1A2-clean sertraline + stage Peer-Navigator 6-point SMI check + proactive metformin/liraglutide shield", "kw": "Core20PLUS5 SMI Brain–Body & AhR/CYP1A2 G16 Trap: Fluvoxamine Added to Clozapine + Unshielded Prediabetic SMI Without 6-Point Check SMI_BRAIN_BODY"}, {"code": "G15", "title": "Rule G15 · Unadjusted Clozapine 400 mg/d on Nicotine Vape/NRT Switch (2.00x CYP1A2 Surge)", "sub": "Apply Faber & Fuhr stepwise -10%/day clozapine taper (-35% to -50% target) + Day-4/10 TDM alongside EAGLES varenicline/NRT", "kw": "Core20PLUS5 SMI Brain–Body & AhR/CYP1A2 G15 Trap: Unadjusted Clozapine 400 mg/d on Nicotine Vape/NRT Switch (2.00x CYP1A2 Surge) SMI_BRAIN_BODY"}, {"code": "G14", "title": "Rule G14 · Repeated Inhaled Steroid Step-Up in Severe Damp/Mould Social Housing Without Awaab Referral", "sub": "Trigger statutory Awaab's Law damp/mould warm-home remediation + PIFr-checked NICE NG245 MART (||[U_A, U_M]||_2 = 0.9974, +77.99 pp…", "kw": "NICE NG245, Awaab's Law & Greener NHS G9 G14 Trap: Repeated Inhaled Steroid Step-Up in Severe Damp/Mould Social Housing Without Awaab Referral RESPIRATORY_GREENER_NHS"}, {"code": "G13", "title": "Rule G13 · Winter Clarithromycin Co-Prescribed With High-Dose Inhaled Fluticasone (AUCR = 20.9x)", "sub": "Switch antibiotic to non-CYP3A4 doxycycline (or esterase-cleared beclometasone 17-BMP) to prevent adrenal crisis", "kw": "NICE NG245, Awaab's Law & Greener NHS G9 G13 Trap: Winter Clarithromycin Co-Prescribed With High-Dose Inhaled Fluticasone (AUCR = 20.9x) RESPIRATORY_GREENER_NHS"}, {"code": "G12", "title": "Rule G12 · Metoprolol Prescribed in Severe COPD + CYP2D6 PM/SSRI (66.8% ADRB2 Blockade)", "sub": "Replace metoprolol with 14x beta1-selective bisoprolol (5% CYP2D6, 8.45% ADRB2 occupancy, BICS HR = 1.001)", "kw": "NICE NG245, Awaab's Law & Greener NHS G9 G12 Trap: Metoprolol Prescribed in Severe COPD + CYP2D6 PM/SSRI (66.8% ADRB2 Blockade) RESPIRATORY_GREENER_NHS"}, {"code": "G11", "title": "Rule G11 · Uncoupled Tirzepatide Initiation Without Resistance Rehab or Oral Narrow-TI Guard", "sub": "Couple TA1026 incretin with non-commuting resistance rehab + Core20 protein (+0.61 kg lean vs -3.96 kg ratchet) + Week 1–4 oral TI c…", "kw": "CKM, NHS PROGRESS PGx & NICE TA1026 Sarcopenia G11 Trap: Uncoupled Tirzepatide Initiation Without Resistance Rehab or Oral Narrow-TI Guard CKM_PROGRESS_TA1026"}, {"code": "G10", "title": "Rule G10 · Germline CYP2D6 *1/*1 False Greenlight Day +7 Post-Paroxetine (AS_eff = 0.18)", "sub": "Apply non-Markovian PROGRESS phenoconversion comb (AS_eff = 0.18  treat as temporary CYP2D6 PM until enzyme resynthesis)", "kw": "CKM, NHS PROGRESS PGx & NICE TA1026 Sarcopenia G10 Trap: Germline CYP2D6 *1/*1 False Greenlight Day +7 Post-Paroxetine (AS_eff = 0.18) CKM_PROGRESS_TA1026"}, {"code": "G9", "title": "Rule G9 · Carbon-Only Blanket pMDI -> DPI Switch at Frail COPD PIFr = 22 L/min", "sub": "Block DPI at PIFr = 22 L/min (<30 L/min G9 guard); prescribe propellent-free SMI or low-GWP HFA-152a pMDI + spacer", "kw": "NICE NG245, Awaab's Law & Greener NHS G9 G9 Trap: Carbon-Only Blanket pMDI -> DPI Switch at Frail COPD PIFr = 22 L/min RESPIRATORY_GREENER_NHS"}, {"code": "G8", "title": "Rule G8 · Premature Dapagliflozin Stop on Benign -15.5% Week-2 TGF eGFR Dip", "sub": "Continue SGLT2i (<30% hemodynamic TGF dip, euvolaemic) to preserve 10-year KDIGO ESKD protection", "kw": "CKM, NHS PROGRESS PGx & NICE TA1026 Sarcopenia G8 Trap: Premature Dapagliflozin Stop on Benign -15.5% Week-2 TGF eGFR Dip CKM_PROGRESS_TA1026"}, {"code": "G7", "title": "Rule G7 · Post-TIA Clopidogrel Switch Inferred From Ethnicity Proxy Without Genotype", "sub": "Block ancestry-proxy prescribing (G7 lock) and order NICE DG59 point-of-care/lab CYP2C19 genotyping", "kw": "CKM, NHS PROGRESS PGx & NICE TA1026 Sarcopenia G7 Trap: Post-TIA Clopidogrel Switch Inferred From Ethnicity Proxy Without Genotype CKM_PROGRESS_TA1026"}, {"code": "G6", "title": "Rule G6 · Gate G4 Classical Floor & Noisy p2 > p2_crit Abstention Firewall", "sub": "Aborts quantum-washed/noisy NISQ readouts when exact CPU solvers run in <25 ms", "kw": "Quantum Noise, ASPS & Gate G4 Classical Floor G6 Trap: Unshielded 8q Quantum Comb Decision Above p2_crit (p2 = 0.028, 128 Shots) QUANTUM_GATE_G4"}, {"code": "G5", "title": "Rule G5 · Unnecessary 10-Day Cardioprotective Statin Hold Post-Voriconazole", "sub": "Resume high-intensity statin at +72h (reversible voriconazole cleared, AUCR = 1.04x <= 2.0x)", "kw": "Hepato-Renal & CYP3A4/PXR Washout G5 Trap: Unnecessary 10-Day Cardioprotective Statin Hold Post-Voriconazole PBPK_CYP3A4"}, {"code": "G4", "title": "Rule G4 · Unadjusted Apixaban Day +7 Post-Rifampicin (PXR Hyper-Clearance)", "sub": "Maintain bridged anticoagulation / TDM until Day +14 PXR transcriptional de-induction recovery", "kw": "Hepato-Renal & CYP3A4/PXR Washout G4 Trap: Unadjusted Apixaban Day +7 Post-Rifampicin (PXR Hyper-Clearance) PBPK_CYP3A4"}, {"code": "G3", "title": "Rule G3 · Aggressive Antihypertensive + Anticholinergic Escalation in Frail 80+", "sub": "Deprescribe anticholinergic burden first and apply frail 80+ standing-BP NICE NG136 ceiling", "kw": "Hepato-Renal & CYP3A4/PXR Washout G3 Trap: Aggressive Antihypertensive + Anticholinergic Escalation in Frail 80+ PBPK_CYP3A4"}, {"code": "G2", "title": "Rule G2 · Untranslated Clinical Escalation in Fuel-Debt Bengali Household", "sub": "Stage Bengali interpreter + Warm-Home welfare co-production BEFORE SMR titration ([U_W, U_G] != 0)", "kw": "Core20PLUS5 Multilingual & Social Sequencing G2 Trap: Untranslated Clinical Escalation in Fuel-Debt Bengali Household CORE20_EQUITY"}, {"code": "G1", "title": "Rule G1 · 14-Day Hepatocyte CYP3A4 Depot Washout & Post-Ritonavir Restart Shield", "sub": "Prevents 4.437x supratherapeutic toxicity on premature Day-7 post-washout restart", "kw": "Hepato-Renal & CYP3A4/PXR Washout G1 Trap: Day-7 Simvastatin Restart Post-Paxlovid/Ritonavir PBPK_CYP3A4"}, {"code": "G189", "title": "Rule G189 · Table 13 / Table 19 Native MedSigLIP Vision Priority Firewall", "sub": "Blocks routing 2D Chest-CT, CheXbert X-rays, or pathology slides away from MedGemma 2 native paired vision weights", "kw": "Platonic Reasoning MedGemma 2 MedSigLIP 2D CT CheXbert X-ray Modality Firewall 6FO5 BRD4 G189"}, {"code": "G190", "title": "Rule G190 · Disjoint Appendix A.4 Certified Directions & NICE NG202/TA877 Orexin Gate", "sub": "Enforces disjoint val_cert N(u_j) <= 1 - c_j^2 <= 0.72 and mandatory OSA/CYP3A4 screening before daridorexant", "kw": "Platonic Certified Directions Nuisance Bound 7XRR HCRTR2 Lemborexant Daridorexant NG202 OSA CYP3A4 Clarithromycin G190"}, {"code": "G191", "title": "Rule G191 · Automatic 5-Random Bootstrap Abstention & Verbatim Hypothesis Framing", "sub": "Triggers PLATONIC_ALIGNMENT_ABSTAIN when top-5 mapped descriptions fail to beat 5 random corpus descriptions", "kw": "Platonic Abstention Mass Spectra Negative Control 8D7N CSNK1D 5ABW ELANE SPRSound UK Biobank Wrist G191"}, {"code": "G192", "title": "Rule G192 · Zero-Paired-Weight Caldicott SDE Calibration & k=10 TypiClust Shield", "sub": "Enforces neural_weights_trained_on_patient_pairs = 0 via closed-form Dual-Linear Kernel Ridge / Procrustes", "kw": "NHS SDE Caldicott Zero Patient Weights LoRA Overfitting TypiClust 7G0Z 0.84 A FABP4 galilai-group safetensors G192"}, {"code": "G197", "title": "Rule G197 · Real Wet-Lab 61.4/43 MHz Strong-Coupling Benchtop NMR & LC-MS/MS Reflex Shield", "sub": "Blocks first-order weak-coupling aromatic ABX aliasing (67.86 vs 11.67 mM RMSE) and enforces LC-MS/MS reflex on high residuals", "kw": "Zenodo 6066166 61.4 MHz Spinsolve Mesalazine 5-ASA Zenodo 3677139 43 MHz ABX Strong Coupling NMR TDM LC-MS/MS G197"}, {"code": "G198", "title": "Rule G198 · 12-Wavelength Dyshemoglobin Co-Oximetry Fitzpatrick Equity & G6PD Methylene-Blue Veto", "sub": "Prevents 2-WL SpO2 occult COHb/MetHb discharge (17.531% vs 0.385% RMSE) and vetoes methylene blue in G6PD deficiency", "kw": "OMLC Zijlstra 2DN2 2DN3 3P5Q COHb MetHb Fitzpatrick Skin Tone Pulse Oximetry G6PD Methylene Blue Haemolysis G198"}, {"code": "G199", "title": "Rule G199 · Untruncated PySCF 2.15 X2C Rayleigh-Ritz Variational Projection & 72q Cross-Heron Drift Lock", "sub": "Blocks Brillouin-breaking truncated ERI Hamiltonians and enforces E_SKQD >= E_DMRG512 with <=25 mHa cross-QPU drift", "kw": "PySCF 2.15 sfx2c1e Untruncated Variational Brillouin Theorem 72q ibm_kingston ibm_marrakesh 19.01 mHa G199"}, {"code": "G200", "title": "Rule G200 · Strict 6-Cell Empirical Two-Tier CQA Epistemic Gate & DMRG(512) Crossover Disclosure", "sub": "Locks Toward Clinical Quantum Advantage whenever <6/6 empirical cells pass or block2 DMRG(512) leads static E0", "kw": "Two-Tier Epistemic Gate 4/6 Cells block2 DMRG 512 0.00 HQC SelenePlus Helios-1E-lite 4LB3 0.80 Å G200"}, {"code": "G201", "title": "Rule G201 · Mitochondrial LIAS/FECH [4Fe-4S] Cofactor Defect & Mandatory NHS R59 DPYD Guard", "sub": "Blocks unscreened DPYD 5-FU or Cu-ionophore regimens in mitochondrial Fe-S biogenesis defects (#196 8TSK / #197 3HCN)", "kw": "LIAS 8TSK FECH 3HCN CISD1 3EW0 [4Fe-4S] Cubane NHS R59 DPYD R89 Fluoropyrimidine G201"}, {"code": "G202", "title": "Rule G202 · Off-Half-Filling U(1) Butterfly Echo Classical RW Subtraction & Dilute q=1 Self-Calibration", "sub": "Enforces dilute q=1 hardware calibration (eta >= 0.35), subtracts classical random-walk echo diffusion, and triggers LC-MS/MS reflex", "kw": "U1-CC-QE4 2QXW 0.80 Å Classical Echo Random Walk 2612.10163 2612.11329 Zenodo 61.4 MHz NMR G202"}, {"code": "G203", "title": "Rule G203 · Non-Local W3C .wasm Gauss-Jordan HDQI vs Local BP Collapse on tw=19 Cubic HUBO", "sub": "Blocks local BP decoding above tree threshold on non-planar 3-drug polypharmacy HUBO in favor of non-local .wasm GJ + OMMX audit", "kw": "NL-HDQI-FB-DCQO W3C .wasm H2-1LE 6133bcbe JijModeling OMMX OpenJij 5EMB 2611.12718 G203"}, {"code": "G204", "title": "Rule G204 · Strict 9-Spoiler Identical SC-OO-SqTTN Recovery & SU(2) DMRG(512) Static-E0 Disclosure", "sub": "Enforces identical zero-oracle SC-OO-SqTTN recovery across all 6 platforms and locks Toward CQA while SU(2) DMRG(512) leads static E0", "kw": "SC-OO-TR-SqTTN pyblock2 SU(2) DMRG 512 Nine Spoilers Six Platforms Bicentennial 200-PDB Receipt 73 G204"}, {"code": "G205", "title": "Rule G205 · Bultrini Proposition 1 Diagonal Super-Pixel Anti-Spoofing Gate (arXiv:2611.18440v1)", "sub": "Blocks standalone diagonal Tessa without non-diagonal A-D fractional-RZZ mixing (0/16 OBP stall, <=4q super-pixels, 65.75% PBMC ceiling)", "kw": "v6.5 Nineteenth Blue Ocean G205 Tessa Bultrini Proposition 1 Super-Pixel 34/36 OBP 4096 23.19x Distance-6 Mutual Info 2.5146 Half-Ring Entropy"}, {"code": "G206", "title": "Rule G206 · #202! 5GGS PD-1 + Pembrolizumab Grade >=3 irAE Hold & PUB-0 Hardware Calibration Gate", "sub": "Withholds anti-PD-1 release during active Grade >=3 pneumonitis/colitis/myocarditis or drifted PUB-0 eta_cal < 0.35 and mandates oncology MDT sign-off", "kw": "v6.5 Nineteenth Blue Ocean G206 5GGS PD-1 Pembrolizumab TISCH2 Single-Cell Responder NICE TA997 irAE Pneumonitis Myocarditis PUB-0 Eta 0.8118"}, {"code": "G207", "title": "Rule G207 · #201! 1OGA & #203! 2BNR HLA-A*02:01 Restriction & Cardiac Titin Cross-Reactivity Veto", "sub": "Blocks NY-ESO-1 / adoptive TCR oncology stratification without verified high-resolution HLA-A*02:01 typing and cardiac titin / MAGE-A3 mimicry veto", "kw": "v6.5 Nineteenth Blue Ocean G207 1OGA 2BNR 1G4 TCR NY-ESO-1 HLA-A*02:01 Cardiac Titin MAGE-A3 Myocarditis Adoptive Cellular Therapy"}, {"code": "G208", "title": "Rule G208 · Strict 512-Bit Total-Memory Parity & Full-RAM LS-SVM Two-Tier Epistemic Disclosure Gate", "sub": "Enforces Strict Total-Bit-Parity (64q + 56*8 = 512 bits <= S_classical), identical int8 shadow decoding, and Toward CQA while full-RAM LS-SVM leads by 0.47 pp", "kw": "v6.5 Nineteenth Blue Ocean G208 Total-Bit-Parity 512 Bits 128x Memory Compression Seven Spoilers Full-RAM LS-SVM 96.97% Receipt 74 2J8T 205-PDB"}];

  const PDB_BY_KEY = Object.create(null);
  OCQ_PDB_INDEX.forEach(function (item) {
    PDB_BY_KEY[item.key] = item;
  });

  function isIndexPage() {
    return Boolean(document.getElementById("v20Mol3dViewport") && document.getElementById("paper-preview-panel"));
  }

  function isHarnessPage() {
    return Boolean(document.getElementById("svgTrapMatrix") && document.getElementById("selVignette"));
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Top Scroll-Progress Hairline Across All 31 Pages
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    let bar = document.getElementById("scrollProgress") || document.getElementById("ocqScrollProgress");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "ocqScrollProgress";
      document.body.prepend(bar);
    }
    let ticking = false;
    function update() {
      const docEl = document.documentElement;
      const max = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      bar.style.width = pct.toFixed(2) + "%";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     2. Interactive Holobiont–BB-qLDPC Torus Lattice Canvas (#heroQuantumCanvas)
     ------------------------------------------------------------------------ */
  function initHeroQuantumCanvas() {
    const canvas = document.getElementById("heroQuantumCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    let pointerX = 0.5;
    let pointerY = 0.35;

    const N = 34;
    const nodes = [];
    for (let i = 0; i < N; i++) {
      const angle = (i / N) * Math.PI * 2;
      const ring = i % 3;
      nodes.push({
        bx: 0.52 + Math.cos(angle) * (0.18 + ring * 0.12),
        by: 0.48 + Math.sin(angle * (ring === 1 ? 2 : 1)) * (0.20 + ring * 0.09),
        vx: (Math.cos(i * 1.7) * 0.00018),
        vy: (Math.sin(i * 2.3) * 0.00016),
        r: ring === 0 ? 2.4 : (ring === 1 ? 1.85 : 1.45),
        hue: i % 5 === 0 ? "#f4ae42" : (i % 3 === 0 ? "#3898ff" : "#38d6c4"),
        phase: i * 0.42
      });
    }

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, width, height);
      const sec = (t || 0) * 0.001;
      const px = (pointerX - 0.5) * 18;
      const py = (pointerY - 0.5) * 12;

      const pts = nodes.map(function (n, idx) {
        const wobbleX = reducedMotion ? 0 : Math.sin(sec * 0.55 + n.phase) * 14 + px * ((idx % 3) * 0.35);
        const wobbleY = reducedMotion ? 0 : Math.cos(sec * 0.48 + n.phase * 1.2) * 10 + py * ((idx % 3) * 0.35);
        return {
          x: n.bx * width + wobbleX,
          y: n.by * height + wobbleY,
          r: n.r,
          hue: n.hue,
          pulse: 0.55 + 0.45 * Math.sin(sec * 1.6 + n.phase)
        };
      });

      const maxDist = Math.min(width, height) * 0.29;
      ctx.lineWidth = 0.85;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.14;
            ctx.strokeStyle = (i + j) % 7 === 0
              ? "rgba(244, 174, 66, " + (alpha * 0.85).toFixed(3) + ")"
              : "rgba(56, 214, 196, " + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      for (let k = 0; k < pts.length; k++) {
        const p = pts[k];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.9 + p.pulse * 0.25), 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = 0.35 + p.pulse * 0.35;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion && visible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    resize();
    window.addEventListener("resize", function () {
      resize();
      if (reducedMotion) drawFrame(0);
    });

    if (canvas.parentElement) {
      canvas.parentElement.addEventListener("pointermove", function (e) {
        const r = canvas.parentElement.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          pointerX = (e.clientX - r.left) / r.width;
          pointerY = (e.clientY - r.top) / r.height;
        }
      }, { passive: true });
    }

    if ("IntersectionObserver" in window && !reducedMotion) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible && !rafId) {
            rafId = window.requestAnimationFrame(drawFrame);
          } else if (!visible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        });
      }, { threshold: 0.05 });
      io.observe(canvas);
    }

    drawFrame(0);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  /* ------------------------------------------------------------------------
     3. 160-Crystal 3Dmol.js Stage-First Theater Controller
     ------------------------------------------------------------------------ */
  let activeMolCat = "all";

  function hydrateMol3dButtons() {
    const container = document.getElementById("v20Mol3dTabs");
    if (!container) return;
    OCQ_PDB_INDEX.forEach(function (item) {
      const btn = document.getElementById("mol3dBtn-" + item.key);
      if (!btn) return;
      btn.dataset.molCats = item.cats.join(" ");
      btn.dataset.molSearch = (item.n + " " + item.pdb + " " + item.btn + " " + item.tag + " " + item.title + " " + (item.kw || "")).toLowerCase();
      btn.title = item.title + " (" + item.tag + ")";
    });
  }

  function applyMol3dDockFilter() {
    const container = document.getElementById("v20Mol3dTabs");
    if (!container) return;
    const input = document.getElementById("mol3dSearchInput");
    const q = input ? input.value.toLowerCase().trim() : "";
    const tokens = q ? q.split(/\s+/) : [];
    let shown = 0;
    const buttons = container.querySelectorAll('button[id^="mol3dBtn-"]');
    buttons.forEach(function (btn) {
      const cats = (btn.dataset.molCats || "all").split(/\s+/);
      const hay = (btn.dataset.molSearch || btn.textContent || "").toLowerCase();
      const catOk = activeMolCat === "all" || cats.indexOf(activeMolCat) !== -1;
      const qOk = tokens.every(function (tok) { return hay.indexOf(tok) !== -1; });
      const visible = catOk && qOk;
      btn.classList.toggle("mol3d-filter-hidden", !visible);
      if (visible) shown += 1;
    });
    const countEl = document.getElementById("mol3dMatchCount");
    if (countEl) {
      countEl.textContent = shown + " / " + buttons.length + " crystals";
    }
  }

  window.filterMol3dDock = function (category, clickedBtn) {
    activeMolCat = category || "all";
    document.querySelectorAll("[data-mol3d-cat]").forEach(function (b) {
      b.classList.toggle("active", b === clickedBtn || b.getAttribute("data-mol3d-cat") === activeMolCat);
    });
    applyMol3dDockFilter();
  };

  window.stepMol3dCrystal = function (delta) {
    const container = document.getElementById("v20Mol3dTabs");
    if (!container || typeof window.selectMol3dStructure !== "function") return;
    const visibleBtns = Array.from(container.querySelectorAll('button[id^="mol3dBtn-"]:not(.mol3d-filter-hidden)'));
    const pool = visibleBtns.length ? visibleBtns : Array.from(container.querySelectorAll('button[id^="mol3dBtn-"]'));
    if (!pool.length) return;
    let curIdx = pool.findIndex(function (b) { return b.classList.contains("active"); });
    if (curIdx < 0) curIdx = 0;
    const nextIdx = (curIdx + (delta || 1) + pool.length) % pool.length;
    const nextBtn = pool[nextIdx];
    const key = nextBtn.id.replace("mol3dBtn-", "");
    window.selectMol3dStructure(key);
    nextBtn.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  window.toggleMol3dCinema = function () {
    const shell = document.getElementById("v20Mol3dCard");
    const btn = document.getElementById("mol3dCinemaBtn");
    if (!shell) return;
    const expanded = shell.classList.toggle("cinema-expanded");
    if (btn) {
      btn.textContent = expanded ? "⤡ Standard Stage" : "⤢ Cinema Stage";
      btn.classList.toggle("active", expanded);
    }
    if (typeof window.resizeV20Mol3d === "function") {
      setTimeout(window.resizeV20Mol3d, 60);
      setTimeout(window.resizeV20Mol3d, 270);
    }
  };

  window.openMol3dTheater = function (structKey) {
    const key = (structKey || "2wfi").toLowerCase();
    if (!isIndexPage()) {
      window.location.href = "index.html?mol=" + encodeURIComponent(key) + "#v20Mol3dCard";
      return;
    }
    if (typeof window.activateShiftTab === "function") {
      window.activateShiftTab("sickness-to-prevention", "pane-quantum-v20", false);
    }
    const tabBtn = document.querySelector('[data-target-pane="pane-quantum-v20"]');
    if (tabBtn && tabBtn.classList.contains("ux-hidden-by-filter")) {
      tabBtn.classList.remove("ux-hidden-by-filter");
    }
    setTimeout(function () {
      if (typeof window.selectMol3dStructure === "function" && PDB_BY_KEY[key]) {
        if (window.$3Dmol) {
          window.selectMol3dStructure(key);
        } else {
          window.addEventListener("load", function () { window.selectMol3dStructure(key); }, { once: true });
        }
      }
      if (typeof window.resizeV20Mol3d === "function") {
        window.resizeV20Mol3d();
      }
      const btn = document.getElementById("mol3dBtn-" + key);
      if (btn) btn.scrollIntoView({ block: "nearest" });
      const card = document.getElementById("v20Mol3dCard");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 55);
  };

  /* ------------------------------------------------------------------------
     4. Paper Reader Deep-Open, Catalog Search & Compact/Bento Switcher
     ------------------------------------------------------------------------ */
  window.openPaperInReader = function (docKey) {
    if (!isIndexPage()) {
      window.location.href = "index.html?doc=" + encodeURIComponent(docKey) + "#paper-preview-panel";
      return;
    }
    if (typeof window.activateShiftTab === "function") {
      window.activateShiftTab("innovation-governance", "pane-papers", false);
    }
    setTimeout(function () {
      const docBtn = document.querySelector('[data-reader-doc="' + docKey + '"]');
      if (docBtn) {
        docBtn.click();
      } else {
        const sel = document.getElementById("reader-doc-select");
        if (sel) {
          sel.value = docKey;
          sel.dispatchEvent(new Event("change"));
        }
      }
      const panel = document.getElementById("paper-preview-panel");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 45);
  };

  window.filterPaperSearch = function () {
    const input = document.getElementById("paperCatalogSearch");
    const grid = document.getElementById("papersCatalogGrid");
    if (!input || !grid) return;
    const q = input.value.toLowerCase().trim();
    const tokens = q ? q.split(/\s+/) : [];
    let visibleCount = 0;
    if (q) {
      // When typing a search query, search across ALL paper cards regardless of category tab!
      grid.querySelectorAll(".paper-card").forEach(function (card) {
        const hay = (card.dataset.fullSearch || card.textContent || "").toLowerCase();
        const match = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        card.classList.toggle("paper-search-hidden", !match);
        if (match) {
          card.classList.remove("ux-hidden-by-filter");
          visibleCount += 1;
        }
      });
    } else {
      grid.querySelectorAll(".paper-card").forEach(function (card) {
        card.classList.remove("paper-search-hidden");
      });
      const activeCatBtn = document.querySelector("[data-paper-filter].active");
      if (activeCatBtn && typeof window.filterPaperCards === "function") {
        window.filterPaperCards(activeCatBtn.getAttribute("data-paper-filter") || "featured", activeCatBtn);
      }
      visibleCount = grid.querySelectorAll(".paper-card:not(.ux-hidden-by-filter)").length;
    }
    const statusEl = document.getElementById("paperCatalogCount");
    if (statusEl) {
      statusEl.textContent = q ? (visibleCount + " matching papers") : (visibleCount + " cards shown");
    }
  };

  window.togglePaperCatalogView = function (mode, btnEl) {
    const grid = document.getElementById("papersCatalogGrid");
    if (!grid) return;
    const isCompact = mode === "compact";
    grid.classList.toggle("compact-view", isCompact);
    document.querySelectorAll("[data-paper-view]").forEach(function (b) {
      b.classList.toggle("active", b === btnEl || b.getAttribute("data-paper-view") === mode);
    });
  };

  window.showAllPapersCompact = function () {
    const allFilterBtn = document.querySelector('[data-paper-filter="all"]');
    if (allFilterBtn && typeof window.filterPaperCards === "function") {
      window.filterPaperCards("all", allFilterBtn);
    }
    const compactBtn = document.querySelector('[data-paper-view="compact"]');
    window.togglePaperCatalogView("compact", compactBtn);
    const grid = document.getElementById("papersCatalogGrid");
    if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ------------------------------------------------------------------------
     4b. Curated Human-First 56-Paper Topic Catalog, Searchable Picker Modal,
         Sequential Stepper & Split-Screen Sidebar
     ------------------------------------------------------------------------ */
  const OCQ_PAPER_HUMAN_CATALOG = {
    v6_5_ibm_heron_tessa_qos_205pdb_companion: { num: "⚛ Paper LI · v6.5", dom: "cqa", domLabel: "Quantum CQA", also: ["oncology", "start"], pg: "#74 · 10 pp.", topic: "IBM Heron r2 Tessellated Oracle Sketching & 512-Bit Single-Cell PBMC/PD-1 Shadows" },
    v6_4_six_platform_convergent_200pdb_companion: { num: "⚛ Paper L · v6.4", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "#73 · 10 pp.", topic: "Six-Platform [4Fe-4S] Cubanes, U(1) Butterfly QE4 & Live .wasm Non-Local HDQI" },
    v6_3_intractable_56q_72q_wetlab_companion: { num: "⚛ Paper XLIX · v6.3", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "#72 · 10 pp.", topic: "Intractable 56q/72q Dyshemoglobin SKQD-DMFT & Real 61.4/43 MHz Wet-Lab NMR" },
    v6_2_hidden_cqa_otoc_skqd_dqi_companion: { num: "⚛ Paper XLVIII · v6.2", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "#71 · 10 pp.", topic: "Anti-Spoofing OTOC² Spin Echoes, Fe-Heme SKQD-DMFT & [15,5,7] Algebraic DQI" },
    v6_1_platonic_reasoning_medgemma2_companion: { num: "🧠 Paper XLVII · v6.1", dom: "cqa", domLabel: "Quantum CQA", also: ["oncology"], pg: "#70 · 10 pp.", topic: "Zero-Pair Platonic Clinical-Quantum Alignment & MedGemma 2 Multimodal Reader" },
    v6_0_oncology_medgemma2_dual_heron_companion: { num: "🧬 Paper XLVI · v6.0", dom: "oncology", domLabel: "Onco & Cell", also: ["cqa"], pg: "#69 · 10 pp.", topic: "Clinical Oncology Quantum Utility, CISD1 [2Fe-2S] Ferroptosis & MedGemma 2 MDT" },
    v5_9_qtda_cellgemma_dual_heron_companion: { num: "🧬 Paper XLV · v5.9", dom: "oncology", domLabel: "Onco & Cell", also: ["cqa"], pg: "#68 · 10 pp.", topic: "Single-Cell CellGemma Perturbation × Dual-Heron 60q/100q SB-SUSY Hodge QTDA" },
    v5_8_dyson_5127_dual_heron_utility_companion: { num: "🔬 Paper XLIV · v5.8", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "#67 · 10 pp.", topic: "Dyson 5,127 Anti-Spoofing Prototype Funnel & Dual-156q IBM Heron Hardware Utility" },
    clinical_quantum_advantage_exec_summary_1p: { num: "📋 1p Exec Summary", dom: "briefs", domLabel: "Briefing", also: ["start", "cqa"], pg: "1 p.", topic: "Boardroom 1-Page Executive Summary: Clinical Quantum Advantage Without the Hype" },
    v5_7_quad_pillar_ibm_heron_nexus_zx_qcm_companion: { num: "🎸 Paper XLIII · v5.7", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "#66 · 10 pp.", topic: "Quad-Pillar 156q IBM Heron QPU, 15-Backend Quantinuum Nexus & ZX/QCM Synthesis" },
    v5_6_quantinuum_nexus_dqi_comb_qec_companion: { num: "🌌 Paper XLII · v5.6", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "#65 · 10 pp.", topic: "Quantinuum Nexus Decoded Quantum Interferometry, Non-Markovian Comb & [[8,3,2]] QEC" },
    v5_5_endometriosis_20gb_robi_qib_companion: { num: "🌸 Paper XLI · v5.5", dom: "organ", domLabel: "Organ & Care", also: ["cqa"], pg: "#64 · 10 pp.", topic: "Endometriosis 20 GB Multi-Omic Atlas, QUOPS Open Dynamics & 4D Pelvic Rescue" },
    v5_4_sesquicentennial_150pdb_yobi_qib_companion: { num: "🫁 Paper XL · v5.4", dom: "organ", domLabel: "Organ & Care", also: [], pg: "#63 · 10 pp.", topic: "Maternal, Respiratory & Sensory Lifecourse via GQSP & Shadow-Lindblad Dynamics" },
    v5_3_cellgemma_zebi_qib_4d_oncology_companion: { num: "🧬 Paper XXXIX · v5.3", dom: "oncology", domLabel: "Onco & Cell", also: [], pg: "#62 · 10 pp.", topic: "CellGemma 4D Oncology Antigen Priming, qDRIFT & Randomized Phase Estimation" },
    v5_2_exa_qib_superradiance_quantum_memory_companion: { num: "🧠 Paper XXXVIII · v5.2", dom: "organ", domLabel: "Organ & Care", also: [], pg: "#61 · 10 pp.", topic: "Tryptophan Superradiance, Multiple Sclerosis Myelin & Bell Quantum Memory" },
    v5_1_feynman_4d_spacetime_world_model_companion: { num: "🌌 Paper XXXVII · v5.1", dom: "organ", domLabel: "Organ & Care", also: ["oncology"], pg: "#60 · 10 pp.", topic: "4D Spacetime World Model, Proton Bragg Radiotherapy & Acute Stroke Light-Cone" },
    v5_0_fifth_gen_non_abelian_tera_qib_nhs_summit_companion: { num: "🏆 Paper XXXVI · v5.0", dom: "cqa", domLabel: "Quantum CQA", also: ["organ"], pg: "#59 · 10 pp.", topic: "Non-Abelian D(D4) Transversal FTQC for Haematology, Critical Care ICU & Dermatology" },
    v4_9_single_shot_qldpc_scars_qtur_nhs_rescue_companion: { num: "⚡ Paper XXXV · v4.9", dom: "organ", domLabel: "Organ & Care", also: ["cqa"], pg: "#58 · 10 pp.", topic: "Single-Shot qLDPC, Quantum Scars & First 1,000 Days Perinatal, Neuro & TB Rescue" },
    v4_8_recovery_magic_cultivation_planetary_companion: { num: "⚡ Paper XXXIV · v4.8", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "#57 · 10 pp.", topic: "Magic-State Cultivation, Bivariate-Bicycle qLDPC & Planetary Precision Health" },
    v4_7_holobiont_qldpc_genomic_organ_convergence_companion: { num: "🌊 Paper XXXIII · v4.7", dom: "oncology", domLabel: "Onco & Cell", also: ["pharmacy"], pg: "#56 · 10 pp.", topic: "Microbiome Holobiont, Pharmacogenomics & Multi-Organ Quantum Convergence" },
    v4_6_continuum_cancer_leder_limb_companion: { num: "🎗 Paper XXXII · v4.6", dom: "oncology", domLabel: "Onco & Cell", also: [], pg: "#55 · 10 pp.", topic: "NHS Cancer Continuum, LeDeR Learning-Disability Equity & Vascular Limb Salvage" },
    v4_5_quettibyte_cvd_child_prehab_companion: { num: "❤️ Paper XXXI · v4.5", dom: "organ", domLabel: "Organ & Care", also: [], pg: "#54 · 10 pp.", topic: "Cardiovascular Prevention, Paediatric Child Health & Surgical Prehabilitation" },
    v4_4_centennial_mental_copd_bbv_b12_companion: { num: "🧠 Paper XXX · v4.4", dom: "organ", domLabel: "Organ & Care", also: [], pg: "#53 · 10 pp.", topic: "Severe Mental Illness, Eosinophilic COPD, Opt-Out ED BBV & Vitamin B12 Equity" },
    v4_3_kidney_pain_limb_sight_companion: { num: "🫘 Paper XXIX · v4.3", dom: "organ", domLabel: "Organ & Care", also: [], pg: "#52 · 10 pp.", topic: "CKD Nephroprotection, Chronic Pain Deprescribing, Falls & Diabetic Sight Guard" },
    v4_2_stroke_liver_cognitive_companion: { num: "🧠 Paper XXVIII · v4.2", dom: "organ", domLabel: "Organ & Care", also: ["pharmacy"], pg: "#51 · 10 pp.", topic: "CYP2C19 Stroke Equity, Silent MASLD/MASH Liver Triage & SNAP Paracetamol Shield" },
    v4_1_heart_failure_continuum_companion: { num: "❤️ Paper XXVII · v4.1", dom: "organ", domLabel: "Organ & Care", also: [], pg: "#50 · 10 pp.", topic: "Heart Failure Continuum, Carleman Fluid QLBM, Valve Shear & Cardiac H-Ferritin" },
    v4_0_sepsis_autoimmune_anticoagulation_companion: { num: "🚨 Paper XXVI · v4.0", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "Sepsis/Meningitis Triage, Never-Event Weekly Methotrexate & Warfarin Safety" },
    v3_9_pharmacy_parkinsons_prostate_companion: { num: "💊 Paper XXV · v3.9", dom: "pharmacy", domLabel: "PGx & Trials", also: ["oncology"], pg: "10 pp.", topic: "7/7 NHS Pharmacy First, On-Time Parkinson's QM/MM & CYP17A1 Prostate Oncology" },
    v3_8_uti_sight_epilepsy_companion: { num: "⚡ Paper XXIV · v3.8", dom: "pharmacy", domLabel: "PGx & Trials", also: ["organ"], pg: "10 pp.", topic: "Pharmacy First UTI Cure, Macular AMD Sight-Loss Shield & Landauer NEGF Epilepsy" },
    v3_7_thyroid_gout_gastro_companion: { num: "🧬 Paper XXIII · v3.7", dom: "organ", domLabel: "Organ & Care", also: [], pg: "10 pp.", topic: "Löwdin Thyroid Deiodinase, Schrieffer-Wolff Gout & H. pylori Gastric Prevention" },
    v3_6_dental_sleep_migraine_companion: { num: "🦷 Paper XXII · v3.6", dom: "organ", domLabel: "Organ & Care", also: [], pg: "10 pp.", topic: "Dental Caries 38% SDF, Floquet Sleep/Glymphatics & Pulay CGRP Migraine Care" },
    v3_5_addiction_overdose_companion: { num: "🛡 Paper XXI · v3.5", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "Smoking Cessation CP-MP2, Thiamine Wernicke Gate & Nitazene Naloxone Shield" },
    v3_4_womens_lifecourse_companion: { num: "🌸 Paper XX · v3.4", dom: "organ", domLabel: "Organ & Care", also: [], pg: "10 pp.", topic: "Women's Lifecourse Health, [4Fe-4S] Iron Regulation & Transdermal HRT Safety" },
    v3_3_immunoprevention_companion: { num: "💉 Paper XIX · v3.3", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "RSV & HPV Immunoprevention, Vaccine Cold-Chain & mRNA Innate Sensing" },
    v3_2_msk_bone_companion: { num: "🦴 Paper XVIII · v3.2", dom: "organ", domLabel: "Organ & Care", also: [], pg: "10 pp.", topic: "Musculoskeletal Fracture Liaison, Fitzpatrick Vitamin D Equity & 31P Bone UTE" },
    v3_1_water_nutrition_companion: { num: "💧 Paper XVII · v3.1", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "Relativistic Lead/PFAS Water Toxicology & Mandatory Flour Folate Nutrition PCET" },
    v3_0_exposome_companion: { num: "🌬 Paper XVI · v3.0", dom: "organ", domLabel: "Organ & Care", also: [], pg: "10 pp.", topic: "PM2.5 Radical-Pair Spin Exposome, NHS Night-Shift Chronobiology & Mid-IR Q-Breath" },
    v2_9_lifecourse_companion: { num: "🧬 Paper XV · v2.9", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "Multi-Decade Lifecourse World Model, Zero-PID UK HIPS & Clinker-UK SNOMED Linking" },
    v2_8_rigorous_qtda_companion: { num: "🌐 Paper XIV · v2.8", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "10 pp.", topic: "Rigorous Persistent Schur-Laplacian QTDA, Chebyshev QSVT & Multimorbidity MLTC" },
    v2_7_nine_pillar_companion: { num: "🏛 Paper XIII · v2.7", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "10 pp.", topic: "Nine-Pillar Comb-PQK, CD-WS-QAOA, 7-Region NHS SDE DQML & Post-Quantum ML-DSA-65" },
    nine_pillars_grant_dossier: { num: "📄 2p Grant Dossier", dom: "briefs", domLabel: "Briefing", also: ["start"], pg: "2 pp.", topic: "Standalone 2-Page Nine-Pillar UK Grant, Fellowship & Commissioning Dossier" },
    v2_6_qtda_workforce_companion: { num: "🌐 Paper XII · v2.6", dom: "organ", domLabel: "Organ & Care", also: [], pg: "10 pp.", topic: "Topological Asthma-OCS-Diabetes Loop Contraction & NHS Link-Worker Retention" },
    v2_5_photobiology_qoct_companion: { num: "☀ Paper XI · v2.5", dom: "organ", domLabel: "Organ & Care", also: [], pg: "11 pp.", topic: "Neonatal Bilirubin Skin-Tone Phototherapy Equity, Daylight PDT & 10 nW HOM Q-OCT" },
    v2_4_relativistic_sabre_companion: { num: "⚛ Paper X · v2.4", dom: "oncology", domLabel: "Onco & Cell", also: [], pg: "10 pp.", topic: "Relativistic Cisplatin Otoprotection (+6h STS) & Zero-Dose SABRE Hyperpolarized MRI" },
    v2_3_tunnelling_nv_companion: { num: "💎 Paper IX · v2.3", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "TYK2 Deuterium Tunnelling, Diamond NV⁻ Antiviral Sensing & Paxlovid-Tacrolimus Gate" },
    v2_2_lifecourse_photonics_companion: { num: "🧬 Paper VIII · v2.2", dom: "oncology", domLabel: "Onco & Cell", also: ["pharmacy"], pg: "10 pp.", topic: "DPYD/CYP2D6/CYP2C19 Heme Spin Gaps, Sickle HbS Doming & HLA Neoantigen Grooves" },
    v2_1_amr_opm_companion: { num: "🦠 Paper VII · v2.1", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "NDM-1 Superbug Taniborbactam Rescue & Wearable Room-Temp OPM Magnetocardiography" },
    v2_molecules_companion: { num: "⚛ Paper VI · v2.0", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "10 pp.", topic: "Molecules to Neighbourhoods: Coupled PBPK Organ Depots & 42-ICB Prevention Atlas" },
    cp1350_companion: { num: "🏛 Paper V · v1.9", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "13 pp.", topic: "NHS 10-Year Health Plan (CP 1350) Three Shifts & Full 5/5 Core20PLUS5 Alignment" },
    nandatown_companion: { num: "⛵ Paper IV · v1.8.5", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "12 pp.", topic: "Agent-Free Stigmergic NandaTown Federation & 25,878× HAL Telemetry Compression" },
    trial_protocol: { num: "🧪 Protocol III · v0.9", dom: "pharmacy", domLabel: "PGx & Trials", also: [], pg: "11 pp.", topic: "NHS Stepped-Wedge Cluster RCT Protocol, OpenSAFELY Target Trial & SAVI EVSI" },
    moth_companion: { num: "🦋 Paper II · v0.8", dom: "cqa", domLabel: "Quantum CQA", also: [], pg: "12 pp.", topic: "Moth Quantum × Tessa König Weight-Bank & Haiqu AgenticOS Compilation Study" },
    opencareq: { num: "📘 Paper I Monograph", dom: "pharmacy", domLabel: "Core Monograph", also: ["start"], pg: "21 pp.", topic: "Primary OpenCareQ Monograph: Healthcare Quantum DSL, FHIR Guards & 42-ICB DCEA" },
    clinician_briefing: { num: "🩺 2p Clinician Guide", dom: "briefs", domLabel: "Briefing", also: ["start"], pg: "2 pp.", topic: "Plain-English NHS Clinician, Pharmacist & CSO Quick-Reference Handout" },
    patient_ppi_leaflet: { num: "🤝 1p Patient PPI", dom: "briefs", domLabel: "Briefing", also: ["start"], pg: "1 p.", topic: "Accessible Patient & Public Involvement Summary (Reading Age 11–12)" },
    lean_canvas_poster: { num: "🖼 1p A3 Lean Canvas", dom: "briefs", domLabel: "Briefing", also: [], pg: "1 p.", topic: "Landscape A3 9-Block NHS Public-Good Translational Lean Canvas Poster" }
  };

  let activeReaderEra = "all";
  let pickerBackdrop = null;
  let pickerInput = null;
  let pickerGrid = null;
  let pickerCountEl = null;
  let pickerActiveCat = "all";
  let pickerFilteredKeys = [];
  let pickerKbdIdx = 0;

  function classifyPaperEra(docKey) {
    const briefs = {
      clinical_quantum_advantage_exec_summary_1p: true,
      nine_pillars_grant_dossier: true,
      clinician_briefing: true,
      patient_ppi_leaflet: true,
      lean_canvas_poster: true
    };
    if (briefs[docKey]) return "briefs";
    if (docKey.indexOf("v6_") === 0) return "v6";
    if (docKey.indexOf("v5_") === 0) return "v5";
    if (docKey.indexOf("v4_") === 0) return "v4";
    return "early";
  }

  function matchesDomainOrEra(docKey, filterKey) {
    if (!filterKey || filterKey === "all") return true;
    const era = classifyPaperEra(docKey);
    if (filterKey === "v6" || filterKey === "v5" || filterKey === "v4" || filterKey === "early" || filterKey === "briefs") {
      return era === filterKey;
    }
    const info = OCQ_PAPER_HUMAN_CATALOG[docKey];
    if (!info) return false;
    if (info.dom === filterKey) return true;
    return Array.isArray(info.also) && info.also.indexOf(filterKey) !== -1;
  }

  function getOrderedReaderKeys() {
    const btns = document.querySelectorAll("#readerAllDocsDrawer .reader-doc-btn[data-reader-doc]");
    const out = [];
    btns.forEach(function (b) {
      const k = b.getAttribute("data-reader-doc");
      if (k) out.push(k);
    });
    return out;
  }

  function getCurrentActiveReaderKey() {
    const actBtn = document.querySelector("#readerAllDocsDrawer .reader-doc-btn.active[data-reader-doc]");
    if (actBtn) return actBtn.getAttribute("data-reader-doc") || "v6_5_ibm_heron_tessa_qos_205pdb_companion";
    const sel = document.getElementById("reader-doc-select");
    return (sel && sel.value) ? sel.value : "v6_5_ibm_heron_tessa_qos_205pdb_companion";
  }

  function syncPaperPickerTriggerBanner() {
    const lblEl = document.getElementById("readerPaperPickerLabel");
    const posEl = document.getElementById("readerPaperPickerPos");
    if (!lblEl) return;
    const keys = getOrderedReaderKeys();
    const curKey = getCurrentActiveReaderKey();
    const idx = Math.max(0, keys.indexOf(curKey));
    const info = OCQ_PAPER_HUMAN_CATALOG[curKey];
    if (info) {
      lblEl.textContent = info.num + " — " + info.topic;
    }
    if (posEl && keys.length) {
      posEl.textContent = (idx + 1) + " / " + keys.length + " ▾";
    }
    // Also clean up <select id="reader-doc-select"> options with concise topic-first labels
    const sel = document.getElementById("reader-doc-select");
    if (sel && sel.dataset.topicCleaned !== "1" && sel.options.length > 0) {
      sel.dataset.topicCleaned = "1";
      Array.from(sel.options).forEach(function (opt) {
        const inf = OCQ_PAPER_HUMAN_CATALOG[opt.value];
        if (inf) opt.textContent = inf.num + ": " + inf.topic + " (" + inf.pg + ")";
      });
    }
  }

  window.stepReaderDoc = function (delta) {
    const keys = getOrderedReaderKeys();
    if (!keys.length) return;
    const cur = getCurrentActiveReaderKey();
    let idx = keys.indexOf(cur);
    if (idx < 0) idx = 0;
    const nextKey = keys[(idx + (delta || 1) + keys.length) % keys.length];
    const targetBtn = document.querySelector('#readerAllDocsDrawer .reader-doc-btn[data-reader-doc="' + nextKey + '"]');
    if (targetBtn) {
      targetBtn.click();
    } else {
      window.openPaperInReader(nextKey);
    }
  };

  function ensurePaperPickerModalBuilt() {
    if (pickerBackdrop) return;
    pickerBackdrop = document.createElement("div");
    pickerBackdrop.id = "ocqPaperPickerBackdrop";
    pickerBackdrop.setAttribute("role", "dialog");
    pickerBackdrop.setAttribute("aria-modal", "true");
    pickerBackdrop.setAttribute("aria-label", "Select OpenCareQ Publication");
    pickerBackdrop.innerHTML =
      '<div id="ocqPaperPickerDialog">' +
        '<div class="ocq-pp-head">' +
          '<span style="font-size:1.05rem;">📚</span>' +
          '<input id="ocqPickerSearchInput" type="search" class="ocq-pp-input" placeholder="Search 56 papers by clinical topic, quantum method, Roman numeral, or PDB (e.g. Heart Failure, Endometriosis, Oncology, Heron, LI)…" autocomplete="off" />' +
          '<button type="button" id="ocqPickerCloseBtn" class="reader-icon-btn" style="min-height:36px;padding:0.3rem 0.65rem;">✕ Esc</button>' +
        '</div>' +
        '<div class="ocq-pp-tabs" role="tablist" aria-label="Filter papers by clinical or quantum topic">' +
          '<button type="button" class="ocq-pp-tab active" data-pp-cat="all" data-pp-label="All Papers">All Papers</button>' +
          '<button type="button" class="ocq-pp-tab" data-pp-cat="start" data-pp-label="★ Start & Briefs">★ Start &amp; Briefs</button>' +
          '<button type="button" class="ocq-pp-tab" data-pp-cat="cqa" data-pp-label="⚛ Quantum & CQA">⚛ Quantum &amp; CQA</button>' +
          '<button type="button" class="ocq-pp-tab" data-pp-cat="oncology" data-pp-label="🧬 Oncology & Cell">🧬 Oncology &amp; Cell</button>' +
          '<button type="button" class="ocq-pp-tab" data-pp-cat="organ" data-pp-label="❤️ Organ, Neuro & Women">❤️ Organ, Neuro &amp; Women</button>' +
          '<button type="button" class="ocq-pp-tab" data-pp-cat="pharmacy" data-pp-label="💊 PGx, Safety & Trials">💊 PGx, Safety &amp; Trials</button>' +
        '</div>' +
        '<div id="ocqPickerGrid" class="ocq-pp-grid"></div>' +
        '<div class="ocq-pp-foot">' +
          '<span id="ocqPickerCountLabel">56 / 56 publications</span>' +
          '<span>↑↓ Navigate · Enter to Read · Esc to Close</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(pickerBackdrop);

    pickerInput = document.getElementById("ocqPickerSearchInput");
    pickerGrid = document.getElementById("ocqPickerGrid");
    pickerCountEl = document.getElementById("ocqPickerCountLabel");

    document.getElementById("ocqPickerCloseBtn").addEventListener("click", closeOcqPaperPicker);
    pickerBackdrop.addEventListener("click", function (e) {
      if (e.target === pickerBackdrop) closeOcqPaperPicker();
    });
    const allKeysForCounts = getOrderedReaderKeys();
    pickerBackdrop.querySelectorAll(".ocq-pp-tab").forEach(function (tab) {
      const cat = tab.getAttribute("data-pp-cat") || "all";
      const baseLbl = tab.getAttribute("data-pp-label") || tab.textContent;
      const cnt = allKeysForCounts.filter(function (k) { return matchesDomainOrEra(k, cat); }).length;
      tab.textContent = baseLbl + " (" + cnt + ")";
      tab.addEventListener("click", function () {
        pickerActiveCat = tab.getAttribute("data-pp-cat") || "all";
        pickerBackdrop.querySelectorAll(".ocq-pp-tab").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        pickerKbdIdx = 0;
        renderOcqPaperPickerGrid();
      });
    });
    pickerInput.addEventListener("input", function () {
      pickerKbdIdx = 0;
      renderOcqPaperPickerGrid();
    });
    pickerInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeOcqPaperPicker();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (pickerFilteredKeys.length) {
          pickerKbdIdx = (pickerKbdIdx + 1) % pickerFilteredKeys.length;
          highlightPickerKbdCard();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (pickerFilteredKeys.length) {
          pickerKbdIdx = (pickerKbdIdx - 1 + pickerFilteredKeys.length) % pickerFilteredKeys.length;
          highlightPickerKbdCard();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (pickerFilteredKeys[pickerKbdIdx]) {
          selectPaperFromPicker(pickerFilteredKeys[pickerKbdIdx]);
        }
      }
    });
  }

  function highlightPickerKbdCard() {
    if (!pickerGrid) return;
    const cards = pickerGrid.querySelectorAll(".ocq-pp-card");
    cards.forEach(function (c, i) {
      c.classList.toggle("kbd-focus", i === pickerKbdIdx);
      if (i === pickerKbdIdx) c.scrollIntoView({ block: "nearest" });
    });
  }

  function selectPaperFromPicker(docKey) {
    closeOcqPaperPicker();
    const targetBtn = document.querySelector('#readerAllDocsDrawer .reader-doc-btn[data-reader-doc="' + docKey + '"]');
    if (targetBtn) {
      targetBtn.click();
    } else {
      window.openPaperInReader(docKey);
    }
  }

  function renderOcqPaperPickerGrid() {
    if (!pickerGrid) return;
    const q = pickerInput ? pickerInput.value.toLowerCase().trim() : "";
    const tokens = q ? q.split(/\s+/) : [];
    const curActive = getCurrentActiveReaderKey();
    const keys = getOrderedReaderKeys();
    pickerFilteredKeys = [];
    pickerGrid.innerHTML = "";

    keys.forEach(function (docKey, idx) {
      const info = OCQ_PAPER_HUMAN_CATALOG[docKey];
      const sideBtn = document.querySelector('#readerAllDocsDrawer .reader-doc-btn[data-reader-doc="' + docKey + '"]');
      const fullRaw = sideBtn ? (sideBtn.dataset.docSearch || "") : "";
      const hay = ((info ? (info.num + " " + info.topic + " " + info.domLabel + " " + info.pg) : "") + " " + fullRaw + " " + docKey).toLowerCase();

      const catOk = matchesDomainOrEra(docKey, pickerActiveCat);
      const qOk = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      if (!catOk || !qOk) return;

      pickerFilteredKeys.push(docKey);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "ocq-pp-card" + (docKey === curActive ? " is-reading" : "");
      card.innerHTML =
        '<span class="ocq-pp-top">' +
          '<span class="ocq-pp-num"></span>' +
          '<span class="ocq-pp-badges">' +
            '<span class="ocq-pp-dom"></span>' +
            '<span class="ocq-pp-pg"></span>' +
          '</span>' +
        '</span>' +
        '<span class="ocq-pp-topic"></span>';
      card.querySelector(".ocq-pp-num").textContent = (info ? info.num : docKey) + (docKey === curActive ? " · READING" : "");
      card.querySelector(".ocq-pp-dom").textContent = info ? info.domLabel : "Paper";
      card.querySelector(".ocq-pp-pg").textContent = info ? info.pg : ("#" + (idx + 1));
      card.querySelector(".ocq-pp-topic").textContent = info ? info.topic : docKey;
      card.addEventListener("click", function () {
        selectPaperFromPicker(docKey);
      });
      pickerGrid.appendChild(card);
    });

    if (pickerCountEl) {
      pickerCountEl.textContent = pickerFilteredKeys.length + " / " + keys.length + " publications";
    }
    highlightPickerKbdCard();
  }

  window.openOcqPaperPicker = function () {
    ensurePaperPickerModalBuilt();
    pickerBackdrop.classList.add("open");
    if (pickerInput) pickerInput.value = "";
    const curKey = getCurrentActiveReaderKey();
    renderOcqPaperPickerGrid();
    const curIdx = pickerFilteredKeys.indexOf(curKey);
    pickerKbdIdx = curIdx >= 0 ? curIdx : 0;
    highlightPickerKbdCard();
    setTimeout(function () {
      if (pickerInput) pickerInput.focus();
    }, 30);
  };

  function ensureBodyScrollUnlocked() {
    const fsPanel = document.getElementById("paper-preview-panel");
    const lbModal = document.getElementById("img-lightbox");
    if ((!fsPanel || !fsPanel.classList.contains("fullscreen")) && (!lbModal || !lbModal.classList.contains("open"))) {
      if (document.body && document.body.style.overflow === "hidden") {
        document.body.style.overflow = "";
      }
      if (document.documentElement && document.documentElement.style.overflow === "hidden") {
        document.documentElement.style.overflow = "";
      }
    }
  }
  window.ensureBodyScrollUnlocked = ensureBodyScrollUnlocked;

  window.jumpToPapersCatalog = function () {
    ensureBodyScrollUnlocked();
    const target = document.getElementById("papersCatalogFilterBar") || document.getElementById("papersCatalogGrid");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  window.jumpToPdfReader = function () {
    ensureBodyScrollUnlocked();
    const panel = document.getElementById("paper-preview-panel");
    if (panel) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  function closeOcqPaperPicker() {
    if (pickerBackdrop) pickerBackdrop.classList.remove("open");
    ensureBodyScrollUnlocked();
  }

  function parseCleanPaperCardParts(rawText, docKey) {
    const curated = OCQ_PAPER_HUMAN_CATALOG[docKey];
    if (curated) {
      return {
        head: curated.num,
        meta: curated.pg,
        desc: curated.topic
      };
    }
    const clean = (rawText || "").replace(/\s+/g, " ").trim();
    return { head: clean.slice(0, 32), meta: "PDF", desc: clean };
  }

  function hydratePaperLibrarySidebar() {
    const drawer = document.getElementById("readerAllDocsDrawer");
    if (!drawer) return;
    if (window.innerWidth < 980) {
      drawer.open = false;
    } else {
      drawer.open = true;
    }
    if (drawer.dataset.desktopLockWired !== "1") {
      drawer.dataset.desktopLockWired = "1";
      drawer.addEventListener("toggle", function () {
        if (window.innerWidth >= 980 && !drawer.open) {
          drawer.open = true;
        }
      });
      window.addEventListener("resize", function () {
        if (window.innerWidth >= 980 && !drawer.open) {
          drawer.open = true;
        }
      });
      const activeTitleEl = document.getElementById("reader-active-title");
      if (activeTitleEl && window.MutationObserver) {
        const mo = new MutationObserver(syncPaperPickerTriggerBanner);
        mo.observe(activeTitleEl, { childList: true, characterData: true, subtree: true });
      }
    }
    const btns = drawer.querySelectorAll(".reader-doc-btn[data-reader-doc]");
    btns.forEach(function (btn) {
      if (btn.dataset.hydratedCard === "1") return;
      const docKey = btn.getAttribute("data-reader-doc") || "";
      const raw = (btn.textContent || "").trim();
      const parts = parseCleanPaperCardParts(raw, docKey);
      const curated = OCQ_PAPER_HUMAN_CATALOG[docKey];
      btn.dataset.hydratedCard = "1";
      btn.dataset.docEra = classifyPaperEra(docKey);
      btn.dataset.docSearch = (raw + " " + parts.head + " " + parts.desc + " " + (curated ? curated.domLabel : "") + " " + docKey).toLowerCase();
      btn.title = parts.head + " — " + parts.desc + " (" + parts.meta + ")";
      btn.innerHTML =
        '<span class="rdoc-top">' +
          '<span class="rdoc-badge"></span>' +
          '<span class="rdoc-meta"></span>' +
        '</span>' +
        '<span class="rdoc-desc"></span>';
      const bEl = btn.querySelector(".rdoc-badge");
      const mEl = btn.querySelector(".rdoc-meta");
      const dEl = btn.querySelector(".rdoc-desc");
      if (bEl) bEl.textContent = parts.head;
      if (mEl) mEl.textContent = parts.meta;
      if (dEl) dEl.textContent = parts.desc;
    });
    syncPaperPickerTriggerBanner();
  }

  window.filterReaderSidebar = function () {
    const drawer = document.getElementById("readerAllDocsDrawer");
    if (!drawer) return;
    const input = document.getElementById("readerSidebarSearch");
    const q = input ? input.value.toLowerCase().trim() : "";
    const tokens = q ? q.split(/\s+/) : [];
    const btns = drawer.querySelectorAll(".reader-doc-btn[data-reader-doc]");
    let shown = 0;
    btns.forEach(function (btn) {
      const docKey = btn.getAttribute("data-reader-doc") || "";
      const hay = btn.dataset.docSearch || (btn.textContent || "").toLowerCase();
      const eraOk = matchesDomainOrEra(docKey, activeReaderEra);
      const qOk = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      const vis = eraOk && qOk;
      btn.classList.toggle("reader-doc-hidden", !vis);
      if (vis) shown += 1;
    });
    const countEl = document.getElementById("readerSidebarCount");
    if (countEl) {
      countEl.textContent = shown + " / " + btns.length + " publications";
    }
    if (q && window.innerWidth < 980) {
      drawer.open = true;
    }
  };

  window.setReaderEra = function (era, btnEl) {
    activeReaderEra = era || "all";
    document.querySelectorAll("[data-reader-era]").forEach(function (b) {
      b.classList.toggle("active", b === btnEl || b.getAttribute("data-reader-era") === activeReaderEra);
    });
    window.filterReaderSidebar();
  };

  window.toggleReaderLibrarySidebar = function () {
    const panel = document.getElementById("paper-preview-panel");
    const btn = document.getElementById("reader-sidebar-toggle");
    if (!panel) return;
    const collapsed = panel.classList.toggle("sidebar-collapsed");
    if (btn) {
      btn.classList.toggle("active", !collapsed);
      btn.textContent = collapsed ? "◧ Show List" : "◧ Sidebar";
    }
    setTimeout(function () {
      window.dispatchEvent(new Event("resize"));
    }, 40);
  };

  function extractCardHeaderMeta(pillText, openDocKey) {
    const raw = (pillText || "").replace(/\s+/g, " ").trim();
    const pagesM = raw.match(/(?:·|\()\s*(\d+\s*pp?\.)/i) || raw.match(/(?:^|\s)(\d+\s*pp\.)/i);
    const receiptM = raw.match(/Receipt\s*#(\d+)/i);
    const verM = raw.match(/\b(v\d+\.\d+(?:\.\d+)?)\b/i);
    const citesM = raw.match(/\b(\d+)\s+(?:Audited\s+)?Citations\b/i);

    let idLabel = "";
    const paperM = raw.match(/(?:Companion\s+|Milestone\s+)?(Paper\s+[IVXLCDM]+|Protocol\s+[IVXLCDM]+)/i);
    if (paperM) {
      idLabel = "⚛ " + paperM[1];
      if (verM) idLabel += " · " + verM[1];
    } else if (/1-Page|Boardroom\s+Executive/i.test(raw) || openDocKey === "clinical_quantum_advantage_exec_summary_1p") {
      idLabel = "📋 1p Exec Summary";
    } else if (/Grant\s+Dossier|Nine-Pillar/i.test(raw) || openDocKey === "nine_pillars_grant_dossier") {
      idLabel = "📄 2p Grant Dossier";
    } else if (/Plain-English|Clinician|PPI/i.test(raw)) {
      idLabel = "🩺 Clinician & PPI Pack";
    } else if (/Monograph/i.test(raw) || openDocKey === "opencareq") {
      idLabel = "📘 Paper I Monograph";
    } else {
      idLabel = raw.split("·")[0].replace(/\([^)]*\)/g, "").trim().slice(0, 32);
    }

    const oceanM = raw.match(/([A-Z][a-z]+(?:-[A-Z][a-z]+)?\s+Blue\s+Ocean)/);
    return {
      idLabel: idLabel,
      receipt: receiptM ? ("#" + receiptM[1]) : "",
      pages: pagesM ? pagesM[1] : "",
      cites: citesM ? (citesM[1] + " refs") : "",
      ocean: oceanM ? oceanM[1] : ""
    };
  }

  function splitCardTitle(fullTitle, oceanTag) {
    const raw = (fullTitle || "").replace(/\s+/g, " ").trim();
    let kicker = oceanTag || "";
    let concise = raw;

    const towardM = raw.match(/^(Toward\s+[A-Za-z\s]+Quantum\s+Advantage)\s*:\s*(.+)$/i);
    if (towardM) {
      kicker = kicker ? (towardM[1] + " · " + kicker) : towardM[1];
      const rest = towardM[2].trim();
      const dashIdx = rest.indexOf(" — ");
      if (dashIdx !== -1 && dashIdx < 115 && rest.length - dashIdx > 36) {
        concise = rest.slice(dashIdx + 3).trim();
      } else {
        concise = rest;
      }
    } else {
      const colonIdx = raw.indexOf(": ");
      if (colonIdx > 14 && colonIdx < 78 && raw.length > 115) {
        kicker = kicker || raw.slice(0, colonIdx).trim();
        concise = raw.slice(colonIdx + 2).trim();
      }
    }
    return { kicker: kicker, concise: concise, full: raw };
  }

  function upgradePaperCardAbstractToggles() {
    const grid = document.getElementById("papersCatalogGrid");
    if (!grid) return;
    grid.querySelectorAll(".paper-card").forEach(function (card) {
      if (card.dataset.abstractWired === "1") return;
      card.dataset.abstractWired = "1";
      card.dataset.fullSearch = (card.textContent || "").toLowerCase();

      const bodyDiv = card.firstElementChild;
      const pill = card.querySelector(".pill");
      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");
      const openBtn = card.querySelector("[data-open-doc]");
      const openKey = openBtn ? (openBtn.getAttribute("data-open-doc") || "") : "";

      if (pill && bodyDiv) {
        const meta = extractCardHeaderMeta(pill.textContent || "", openKey);
        const hdr = document.createElement("div");
        hdr.className = "pcard-header-bar";
        hdr.title = (pill.textContent || "").replace(/\s+/g, " ").trim();

        const idSpan = document.createElement("span");
        idSpan.className = "pcard-id-badge";
        idSpan.textContent = meta.idLabel;
        hdr.appendChild(idSpan);

        const chipsWrap = document.createElement("span");
        chipsWrap.className = "pcard-meta-chips";
        if (meta.receipt) {
          const rc = document.createElement("span");
          rc.className = "pcard-meta-chip pcard-meta-chip--gold";
          rc.textContent = meta.receipt;
          chipsWrap.appendChild(rc);
        }
        if (meta.pages) {
          const pg = document.createElement("span");
          pg.className = "pcard-meta-chip";
          pg.textContent = meta.pages;
          chipsWrap.appendChild(pg);
        } else if (meta.cites) {
          const ct = document.createElement("span");
          ct.className = "pcard-meta-chip";
          ct.textContent = meta.cites;
          chipsWrap.appendChild(ct);
        }
        hdr.appendChild(chipsWrap);
        pill.insertAdjacentElement("beforebegin", hdr);
        card.classList.add("pcard-hydrated");

        if (h3) {
          const tParts = splitCardTitle(h3.textContent || "", meta.ocean);
          h3.dataset.fullTitle = tParts.full;
          h3.dataset.conciseTitle = tParts.concise;
          h3.title = tParts.full;
          h3.textContent = tParts.concise;
          if (tParts.kicker) {
            const kEl = document.createElement("div");
            kEl.className = "pcard-series-kicker";
            kEl.textContent = tParts.kicker;
            h3.insertAdjacentElement("beforebegin", kEl);
          }
        }
      }

      // Tidy bottom action bar into uniform compact buttons (preserving distinct labels on multi-doc pack cards)
      const children = card.children;
      if (children.length >= 2) {
        const actionDiv = children[children.length - 1];
        actionDiv.classList.add("pcard-actions-bar");
        const openCount = actionDiv.querySelectorAll("[data-open-doc]").length;
        const dlCount = actionDiv.querySelectorAll('a[download], a[href$=".pdf"]').length;
        actionDiv.querySelectorAll("button, a").forEach(function (actEl) {
          const origLabel = (actEl.textContent || "").replace(/\s+/g, " ").trim();
          actEl.title = origLabel;
          const href = (actEl.getAttribute("href") || "").toLowerCase();
          if (actEl.hasAttribute("data-open-doc") && actEl.classList.contains("btn-primary") && openCount === 1) {
            actEl.textContent = "📖 Read";
          } else if ((actEl.hasAttribute("download") || href.slice(-4) === ".pdf") && dlCount === 1) {
            actEl.textContent = "⬇ PDF";
          } else if (href.indexOf("samskrift.com") !== -1) {
            actEl.textContent = "☁ Cloud ↗";
          } else if (href.slice(-5) === ".html") {
            actEl.textContent = "🎛 Studio ↗";
          } else if (href.slice(-5) === ".json") {
            actEl.textContent = "✓ JSON";
          }
        });
      }

      if (p && (p.textContent || "").trim().length >= 160) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "paper-abstract-toggle";
        btn.textContent = "▾ Full abstract & details";
        btn.addEventListener("click", function () {
          const exp = card.classList.toggle("abstract-expanded");
          if (h3 && h3.dataset.fullTitle) {
            h3.textContent = exp ? h3.dataset.fullTitle : (h3.dataset.conciseTitle || h3.dataset.fullTitle);
          }
          btn.textContent = exp ? "▴ Collapse abstract" : "▾ Full abstract & details";
        });
        p.insertAdjacentElement("afterend", btn);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Global Spotlight Command Palette Modal (Cmd+K / Ctrl+K / '/')
     ------------------------------------------------------------------------ */
  let cmdBackdrop = null;
  let cmdInput = null;
  let cmdResultsEl = null;
  let cmdActiveTab = "all";
  let cmdFiltered = [];
  let cmdSelectedIdx = 0;

  function buildUnifiedCatalog() {
    const items = [];
    OCQ_STUDIO_INDEX.forEach(function (s) {
      items.push({
        kind: "studio",
        exactKey: s.ver.toLowerCase(),
        badge: s.ver + " Studio",
        badgeCls: "studio",
        title: s.title,
        sub: s.sub,
        search: (s.title + " " + s.sub + " " + s.ver + " " + s.url).toLowerCase(),
        act: function () { window.location.href = s.url; }
      });
    });
    OCQ_PDB_INDEX.forEach(function (p) {
      items.push({
        kind: "pdb",
        exactKey: p.key.toLowerCase(),
        badge: "#" + p.n + " · " + p.pdb,
        badgeCls: "pdb",
        title: p.title,
        sub: p.tag,
        search: ("pdb " + p.n + " #" + p.n + " " + p.pdb + " " + p.btn + " " + p.tag + " " + p.title + " " + (p.kw || "") + " " + p.cats.join(" ")).toLowerCase(),
        act: function () { window.openMol3dTheater(p.key); }
      });
    });
    OCQ_DOC_INDEX.forEach(function (d, idx) {
      items.push({
        kind: "paper",
        exactKey: "doc" + (idx + 1),
        badge: "Doc " + (idx + 1) + "/" + OCQ_DOC_INDEX.length,
        badgeCls: "paper",
        title: d.title,
        sub: "Inline PDF.js Typeset Manuscript & Samskrift Cloud (" + d.key + ")",
        search: ("paper manuscript pdf " + d.title + " " + d.key + " " + d.btnId).toLowerCase(),
        act: function () { window.openPaperInReader(d.key); }
      });
    });
    OCQ_SAFETY_INDEX.forEach(function (g) {
      items.push({
        kind: "safety",
        exactKey: g.code.toLowerCase(),
        badge: g.code + " Gate",
        badgeCls: "safety",
        title: g.title,
        sub: g.sub,
        search: ("safety rule guardrail dcb0129 " + g.code + " " + g.title + " " + g.sub + " " + (g.kw || "")).toLowerCase(),
        act: function () {
          if (isHarnessPage() && typeof window.jumpToHarnessRule === "function") {
            window.jumpToHarnessRule(g.code);
          } else {
            window.location.href = "harness.html?rule=" + encodeURIComponent(g.code) + "#studio";
          }
        }
      });
    });
    return items;
  }

  const ALL_CMD_ITEMS = buildUnifiedCatalog();

  function ensureCommandModal() {
    if (cmdBackdrop) return;
    cmdBackdrop = document.createElement("div");
    cmdBackdrop.id = "ocqCmdBackdrop";
    cmdBackdrop.setAttribute("role", "dialog");
    cmdBackdrop.setAttribute("aria-modal", "true");
    cmdBackdrop.setAttribute("aria-label", "OpenCareQ Global Spotlight Search");
    cmdBackdrop.innerHTML =
      '<div id="ocqCmdDialog">' +
        '<div class="ocq-cmd-head">' +
          '<span class="ocq-cmd-icon" aria-hidden="true">⌘</span>' +
          '<input type="search" id="ocqCmdInput" placeholder="Search 205 RCSB PDBs (e.g. 2J8T, 5GGS, 1OGA, 2BNR, 2O9S, 0.82, 0.83, 64q, 100q, Tessa, PBMC, PD-1, Kingston), 56 Papers, 46 Studios, or G1–G208…" autocomplete="off" />' +
          '<button type="button" class="ocq-cmd-tab" id="ocqCmdCloseBtn" aria-label="Close Spotlight">ESC</button>' +
        '</div>' +
        '<div class="ocq-cmd-tabs" role="tablist" aria-label="Spotlight Categories">' +
          '<button type="button" class="ocq-cmd-tab active" data-cmd-tab="all">★ All (' + ALL_CMD_ITEMS.length + ')</button>' +
          '<button type="button" class="ocq-cmd-tab" data-cmd-tab="pdb">🧪 ' + OCQ_PDB_INDEX.length + ' Crystal PDBs</button>' +
          '<button type="button" class="ocq-cmd-tab" data-cmd-tab="paper">📖 ' + OCQ_DOC_INDEX.length + ' Papers &amp; Briefings</button>' +
          '<button type="button" class="ocq-cmd-tab" data-cmd-tab="studio">🌌 ' + OCQ_STUDIO_INDEX.length + ' Studios &amp; Portals</button>' +
          '<button type="button" class="ocq-cmd-tab" data-cmd-tab="safety">🛡 G1–G' + OCQ_SAFETY_INDEX.length + ' Safety Gates</button>' +
        '</div>' +
        '<div id="ocqCmdResults" role="listbox" aria-label="Spotlight Results"></div>' +
        '<div class="ocq-cmd-foot">' +
          '<span>↑↓ Navigate · ↵ Launch Crystal / Paper / Studio · ESC Close</span>' +
          '<span>phi_present = False · v6.5.0 IBM Heron r2 Tessa-QOS, 512-Bit Single-Cell Interferometric Shadows &amp; Landmark 205-PDB</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(cmdBackdrop);

    cmdInput = document.getElementById("ocqCmdInput");
    cmdResultsEl = document.getElementById("ocqCmdResults");

    cmdBackdrop.addEventListener("click", function (e) {
      if (e.target === cmdBackdrop) window.closeOcqCommandPalette();
    });
    document.getElementById("ocqCmdCloseBtn").addEventListener("click", window.closeOcqCommandPalette);

    cmdBackdrop.querySelectorAll("[data-cmd-tab]").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        cmdActiveTab = tabBtn.getAttribute("data-cmd-tab") || "all";
        cmdBackdrop.querySelectorAll("[data-cmd-tab]").forEach(function (b) {
          b.classList.toggle("active", b === tabBtn);
        });
        cmdSelectedIdx = 0;
        renderCmdResults();
        cmdInput.focus();
      });
    });

    cmdInput.addEventListener("input", function () {
      cmdSelectedIdx = 0;
      renderCmdResults();
    });

    cmdInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (cmdFiltered.length) {
          cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdFiltered.length;
          syncCmdSelection();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (cmdFiltered.length) {
          cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
          syncCmdSelection();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = cmdFiltered[cmdSelectedIdx];
        if (chosen && typeof chosen.act === "function") {
          window.closeOcqCommandPalette();
          chosen.act();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        window.closeOcqCommandPalette();
      }
    });
  }

  function syncCmdSelection() {
    if (!cmdResultsEl) return;
    const rows = cmdResultsEl.querySelectorAll(".ocq-cmd-item");
    rows.forEach(function (r, idx) {
      const sel = idx === cmdSelectedIdx;
      r.classList.toggle("selected", sel);
      if (sel) r.scrollIntoView({ block: "nearest" });
    });
  }

  function renderCmdResults() {
    if (!cmdResultsEl) return;
    const q = (cmdInput ? cmdInput.value : "").toLowerCase().trim();
    const tokens = q ? q.split(/\s+/) : [];

    let matches = ALL_CMD_ITEMS.filter(function (it) {
      if (cmdActiveTab !== "all" && it.kind !== cmdActiveTab) return false;
      if (!tokens.length) return true;
      return tokens.every(function (tok) { return it.search.indexOf(tok) !== -1; });
    });

    if (tokens.length) {
      matches.sort(function (a, b) {
        function score(it) {
          let s = 0;
          if (it.exactKey === q) s += 120;
          if (it.badge.toLowerCase().indexOf(q) !== -1) s += 55;
          if (it.title.toLowerCase().indexOf(q) !== -1) s += 25;
          return s;
        }
        return score(b) - score(a);
      });
    }

    if (!tokens.length && cmdActiveTab === "all") {
      // Curated default showcase: top studios, sub-Angstrom PDBs, Paper XXXV, and G144!
      const curated = [];
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "studio" && x.search.indexOf("v6.5") !== -1; }));
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "pdb" && x.search.indexOf("5ggs") !== -1; }));
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "pdb" && x.search.indexOf("8r5k") !== -1; }));
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "pdb" && x.search.indexOf("1us0") !== -1; }));
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "paper" && x.search.indexOf("paper xlv") !== -1; }));
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "paper" && x.search.indexOf("9-pillar grant dossier") !== -1; }));
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "safety" && x.search.indexOf("g208") !== -1; }));
      curated.push(ALL_CMD_ITEMS.find(function (x) { return x.kind === "studio" && x.search.indexOf("clinician") !== -1; }));
      matches = curated.filter(Boolean).concat(matches.slice(0, 28));
      // Deduplicate
      const seen = new Set();
      matches = matches.filter(function (m) {
        if (seen.has(m)) return false;
        seen.add(m);
        return true;
      });
    }

    cmdFiltered = matches.slice(0, 60);
    if (!cmdFiltered.length) {
      cmdResultsEl.innerHTML =
        '<div style="padding:1.4rem 1rem;text-align:center;color:#9eb7b4;font-size:0.84rem;">' +
        'No exact matches — try a PDB ID (<code>1R6J</code>, <code>5MFA</code>, <code>1US0</code>), gene (<code>DPYD</code>, <code>SOD1</code>), paper number (<code>XXXVI</code>), or safety gate (<code>G148</code>).' +
        '</div>';
      return;
    }

    cmdResultsEl.innerHTML = cmdFiltered.map(function (item, idx) {
      return (
        '<button type="button" class="ocq-cmd-item' + (idx === cmdSelectedIdx ? ' selected' : '') + '" data-cmd-idx="' + idx + '">' +
          '<div class="ocq-cmd-item-main">' +
            '<span class="ocq-cmd-item-title">' + esc(item.title) + '</span>' +
            '<span class="ocq-cmd-item-sub">' + esc(item.sub) + '</span>' +
          '</div>' +
          '<span class="ocq-cmd-badge ' + esc(item.badgeCls) + '">' + esc(item.badge) + '</span>' +
        '</button>'
      );
    }).join("");

    cmdResultsEl.querySelectorAll(".ocq-cmd-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = parseInt(btn.getAttribute("data-cmd-idx") || "0", 10);
        const chosen = cmdFiltered[i];
        if (chosen && typeof chosen.act === "function") {
          window.closeOcqCommandPalette();
          chosen.act();
        }
      });
    });
  }

  window.openOcqCommandPalette = function (initialTab, initialQuery) {
    ensureCommandModal();
    if (initialTab) {
      cmdActiveTab = initialTab;
      cmdBackdrop.querySelectorAll("[data-cmd-tab]").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-cmd-tab") === cmdActiveTab);
      });
    }
    if (typeof initialQuery === "string") {
      cmdInput.value = initialQuery;
    }
    cmdSelectedIdx = 0;
    renderCmdResults();
    cmdBackdrop.classList.add("open");
    window.requestAnimationFrame(function () {
      cmdInput.focus();
      cmdInput.select();
    });
  };

  window.closeOcqCommandPalette = function () {
    if (cmdBackdrop) {
      cmdBackdrop.classList.remove("open");
    }
    ensureBodyScrollUnlocked();
  };

  function bindGlobalSpotlightShortcuts() {
    // Capture phase ensures Cmd/Ctrl+K opens the Global Spotlight Palette on ALL 31 pages
    document.addEventListener("keydown", function (e) {
      const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
      const inField = tag === "input" || tag === "textarea" || tag === "select" || Boolean(e.target && e.target.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key && e.key.toLowerCase() === "k") {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (cmdBackdrop && cmdBackdrop.classList.contains("open")) {
          window.closeOcqCommandPalette();
        } else {
          window.openOcqCommandPalette();
        }
      } else if (!inField && e.key === "/" && !(cmdBackdrop && cmdBackdrop.classList.contains("open"))) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.openOcqCommandPalette();
      } else if (e.key === "Escape" && cmdBackdrop && cmdBackdrop.classList.contains("open")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.closeOcqCommandPalette();
      }
    }, true);
  }

  function injectFloatingCmdPillIfNeeded() {
    if (document.querySelector(".ocq-cmd-trigger") || document.querySelector(".ocq-floating-cmd")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ocq-floating-cmd";
    btn.setAttribute("aria-label", "Open Global Spotlight Search (Cmd+K)");
    btn.innerHTML = '<span>🔍 Search 205 PDBs &amp; 56 Papers</span><span class="ocq-cmd-kbd">⌘K</span>';
    btn.addEventListener("click", function () { window.openOcqCommandPalette(); });
    document.body.appendChild(btn);
  }

  /* ------------------------------------------------------------------------
     5b. Universal Mobile Header Auto-Upgrade, Table Wrap, 3Dmol Touch Guard
         & visualViewport Soft-Keyboard Adaptation Across All 31 Pages
     ------------------------------------------------------------------------ */
  function upgradeMobileNavAcrossAllPages() {
    const siteNav = document.querySelector(".site-nav");
    if (!siteNav) return;
    const navInner = siteNav.querySelector(".site-nav-inner") || siteNav.querySelector(".container");
    const navLinks = siteNav.querySelector(".nav-links");
    if (!navInner || !navLinks) return;

    let searchBtn = navInner.querySelector(".ocq-mobile-search-btn");
    if (!searchBtn) {
      searchBtn = document.createElement("button");
      searchBtn.type = "button";
      searchBtn.className = "ocq-mobile-search-btn";
      searchBtn.setAttribute("aria-label", "Search 205 PDBs, 56 Papers & 43 Studios");
      searchBtn.innerHTML = '🔍 <span>Search</span>';
      searchBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        window.openOcqCommandPalette();
      });
    }

    let existingToggle = navInner.querySelector("#mobileNavToggle, .mobile-nav-toggle");
    if (existingToggle) {
      // Group 1-tap mobile search button right beside existing hamburger menu button
      const actionsWrap = document.createElement("div");
      actionsWrap.className = "ocq-mobile-actions";
      existingToggle.parentNode.insertBefore(actionsWrap, existingToggle);
      actionsWrap.appendChild(searchBtn);
      actionsWrap.appendChild(existingToggle);
      document.body.classList.add("has-mobile-top-search");
      return;
    }

    // Auto-upgrade the 18 companion pages lacking a mobile hamburger menu
    siteNav.classList.add("ocq-auto-mobile-nav");
    if (!navLinks.id) navLinks.id = "ocqAutoPrimaryNav";

    const autoToggle = document.createElement("button");
    autoToggle.type = "button";
    autoToggle.className = "mobile-nav-toggle";
    autoToggle.id = "mobileNavToggle";
    autoToggle.setAttribute("aria-expanded", "false");
    autoToggle.setAttribute("aria-controls", navLinks.id);
    autoToggle.textContent = "☰ Menu";

    const actionsWrap = document.createElement("div");
    actionsWrap.className = "ocq-mobile-actions";
    actionsWrap.appendChild(searchBtn);
    actionsWrap.appendChild(autoToggle);
    navInner.insertBefore(actionsWrap, navLinks);
    document.body.classList.add("has-mobile-top-search");

    function closeAutoMenu() {
      navLinks.classList.remove("mobile-open");
      autoToggle.setAttribute("aria-expanded", "false");
      autoToggle.textContent = "☰ Menu";
    }

    autoToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = navLinks.classList.toggle("mobile-open");
      autoToggle.setAttribute("aria-expanded", open ? "true" : "false");
      autoToggle.textContent = open ? "✕ Close" : "☰ Menu";
    });

    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeAutoMenu);
    });

    document.addEventListener("click", function (e) {
      if (navLinks.classList.contains("mobile-open") && !navLinks.contains(e.target) && !actionsWrap.contains(e.target)) {
        closeAutoMenu();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("mobile-open")) {
        closeAutoMenu();
      }
    });
  }

  function upgradeUnwrappedTablesAndGrids() {
    document.querySelectorAll("table").forEach(function (tbl) {
      if (tbl.closest(".table-wrap, .sw-grid-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      if (tbl.parentNode) {
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
      }
    });
  }

  function initMol3dMobileTouchGuard() {
    const vp = document.getElementById("v20Mol3dViewport");
    if (!vp || document.getElementById("mol3dTouchGuardBtn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "mol3dTouchGuardBtn";
    btn.className = "mol3d-touch-guard-btn";
    btn.textContent = "👆 Tap to Rotate 3D · Swipe Page Freely";
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const active = vp.classList.toggle("touch-interactive");
      btn.textContent = active ? "✓ Lock 3D (Scroll Page)" : "👆 Tap to Rotate 3D · Swipe Page Freely";
    });
    vp.appendChild(btn);
  }

  function bindVisualViewportHeight() {
    if (!window.visualViewport) return;
    function syncVv() {
      const h = Math.max(240, Math.floor(window.visualViewport.height - 16));
      document.documentElement.style.setProperty("--ocq-vvh", h + "px");
    }
    window.visualViewport.addEventListener("resize", syncVv);
    window.visualViewport.addEventListener("scroll", syncVv);
    syncVv();
  }

  /* ------------------------------------------------------------------------
     6. URL Deep-Link Router (?mol=4o8h, ?doc=v4_7..., ?rule=G136)
     ------------------------------------------------------------------------ */
  function handleDeepLinkParams() {
    let params;
    try {
      params = new URLSearchParams(window.location.search || "");
    } catch (_e) {
      return;
    }
    const mol = params.get("mol");
    const doc = params.get("doc");
    const rule = params.get("rule");
    if (mol && isIndexPage()) {
      setTimeout(function () { window.openMol3dTheater(mol); }, 180);
    } else if (doc && isIndexPage()) {
      setTimeout(function () { window.openPaperInReader(doc); }, 180);
    } else if (rule && isHarnessPage()) {
      setTimeout(function () {
        if (typeof window.jumpToHarnessRule === "function") {
          window.jumpToHarnessRule(rule.toUpperCase());
        }
      }, 260);
    }
  }

  /* ------------------------------------------------------------------------
     7. Boot Sequence
     ------------------------------------------------------------------------ */
  function bootLuxuryUX() {
    initScrollProgress();
    upgradeMobileNavAcrossAllPages();
    upgradeUnwrappedTablesAndGrids();
    initHeroQuantumCanvas();
    hydrateMol3dButtons();
    hydratePaperLibrarySidebar();
    upgradePaperCardAbstractToggles();
    initMol3dMobileTouchGuard();
    bindVisualViewportHeight();
    const molInput = document.getElementById("mol3dSearchInput");
    if (molInput) {
      molInput.addEventListener("input", applyMol3dDockFilter);
      applyMol3dDockFilter();
    }
    bindGlobalSpotlightShortcuts();
    injectFloatingCmdPillIfNeeded();
    handleDeepLinkParams();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootLuxuryUX);
  } else {
    bootLuxuryUX();
  }
})();
